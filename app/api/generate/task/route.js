// /app/api/generate/task/route.js
// 定时任务管理 API

import { neon } from "@neondatabase/serverless";
import { getDatabaseUrl, saveAddressesBatch } from "../utils";
import { fetchRealAddress } from "@/lib/addressGenerator";

// API Key：可通过环境变量 TASK_API_KEY 覆盖
const TASK_API_KEY = process.env.TASK_API_KEY ?? "FKgyIuKfos@B9!Gwg$";

// 美国50个州（排除夏威夷），按首字母排序
const US_STATES_ROTATION = [
  "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "FL", "GA",
  "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD", "MA",
  "MI", "MN", "MS", "MO", "MT", "NE", "NV", "NH", "NJ", "NM",
  "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC", "SD",
  "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY"
];

// 全局任务状态（用于内存中的定时器管理）
// 防止 HMR 导致定时器丢失引用
if (!global.taskState) {
  global.taskState = {
    isRunning: false,
    timeoutId: null, // 改为 timeoutId
    runId: null,
  };
}
const taskState = global.taskState;

const TOTAL_STATES = US_STATES_ROTATION.length;

const DEFAULT_ADDRESSES_PER_STATE = 10;
const MIN_ADDRESSES_PER_STATE = 1;
const MAX_ADDRESSES_PER_STATE = 100;
const DEFAULT_INTERVAL_SECONDS = 600;
const MIN_INTERVAL_SECONDS = 10;
const MAX_INTERVAL_SECONDS = 86400; // 24h

/**
 * 校验 key 参数，失败时返回错误 Response，成功返回 null
 */
function validateKey(searchParams) {
  const key = searchParams.get("key");
  if (!key || key !== TASK_API_KEY) {
    return Response.json(
      { success: false, error: "Invalid or missing key" },
      { status: 401 }
    );
  }
  return null;
}

// 确保 task_state 表存在（Neon 参数化查询中 DEFAULT 需用字面量）
async function ensureTaskStateTable() {
  const databaseUrl = getDatabaseUrl();
  if (!databaseUrl) {
    throw new Error("Database URL not configured");
  }
  const sql = neon(databaseUrl);
  await sql`
    CREATE TABLE IF NOT EXISTS task_state (
      id INTEGER PRIMARY KEY DEFAULT 1,
      is_running BOOLEAN DEFAULT false,
      current_state_index INTEGER DEFAULT 0,
      completed_states INTEGER DEFAULT 0,
      total_states INTEGER DEFAULT 49,
      addresses_per_state INTEGER DEFAULT 10,
      interval_seconds INTEGER DEFAULT 600,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      CONSTRAINT single_row CHECK (id = 1)
    )
  `;
  await sql`ALTER TABLE task_state ADD COLUMN IF NOT EXISTS addresses_per_state INTEGER DEFAULT 10`;
  await sql`ALTER TABLE task_state ADD COLUMN IF NOT EXISTS interval_seconds INTEGER DEFAULT 600`;
  await sql`ALTER TABLE task_state ADD COLUMN IF NOT EXISTS state_codes TEXT`;
  await sql`ALTER TABLE task_state ADD COLUMN IF NOT EXISTS run_id TEXT`;
}

/**
 * 解析并校验州代码列表，返回有效州数组
 */
function parseAndValidateStates(statesParam) {
  if (!statesParam || typeof statesParam !== "string") return null;
  const codes = statesParam
    .split(/[,，\s]+/)
    .map((s) => s.trim().toUpperCase())
    .filter(Boolean);
  const valid = codes.filter((c) => US_STATES_ROTATION.includes(c));
  return valid.length > 0 ? valid : null;
}

// 从数据库获取任务状态
async function getTaskStateFromDB() {
  const databaseUrl = getDatabaseUrl();
  if (!databaseUrl) {
    throw new Error("Database URL not configured");
  }

  const sql = neon(databaseUrl);

  try {
    await ensureTaskStateTable();

    const result = await sql`
      SELECT * FROM task_state WHERE id = 1
    `;

    if (result.length === 0) {
      await sql`
        INSERT INTO task_state (id, is_running, current_state_index, completed_states, total_states, addresses_per_state)
        VALUES (1, false, 0, 0, ${TOTAL_STATES}, ${DEFAULT_ADDRESSES_PER_STATE})
      `;
      return {
        isRunning: false,
        currentStateIndex: 0,
        completedStates: 0,
        totalStates: US_STATES_ROTATION.length,
        addressesPerState: DEFAULT_ADDRESSES_PER_STATE,
      };
    }

    const row = result[0];
    const stateCodes = row.state_codes
      ? row.state_codes.split(",").map((s) => s.trim()).filter(Boolean)
      : null;
    return {
      isRunning: row.is_running,
      currentStateIndex: row.current_state_index,
      completedStates: row.completed_states,
      totalStates: row.total_states,
      addressesPerState: row.addresses_per_state ?? DEFAULT_ADDRESSES_PER_STATE,
      intervalSeconds: row.interval_seconds ?? DEFAULT_INTERVAL_SECONDS,
      stateCodes: stateCodes && stateCodes.length > 0 ? stateCodes : US_STATES_ROTATION,
      runId: row.run_id,
    };
  } catch (error) {
    console.error("Error getting task state from DB:", error);
    return {
      isRunning: false,
      currentStateIndex: 0,
      completedStates: 0,
      totalStates: TOTAL_STATES,
      addressesPerState: DEFAULT_ADDRESSES_PER_STATE,
      intervalSeconds: DEFAULT_INTERVAL_SECONDS,
      stateCodes: US_STATES_ROTATION,
      runId: null,
    };
  }
}

// 更新数据库中的任务状态
async function updateTaskStateInDB(state) {
  const databaseUrl = getDatabaseUrl();
  if (!databaseUrl) {
    throw new Error("Database URL not configured");
  }

  const sql = neon(databaseUrl);

  const stateCodesStr = state.stateCodes ? state.stateCodes.join(",") : null;
  await sql`
    UPDATE task_state 
    SET 
      is_running = ${state.isRunning},
      current_state_index = ${state.currentStateIndex},
      completed_states = ${state.completedStates},
      total_states = ${state.totalStates ?? null},
      addresses_per_state = ${state.addressesPerState ?? DEFAULT_ADDRESSES_PER_STATE},
      interval_seconds = COALESCE(${state.intervalSeconds ?? null}, interval_seconds),
      state_codes = COALESCE(${stateCodesStr}, state_codes),
      run_id = COALESCE(${state.runId ?? null}, run_id),
      updated_at = CURRENT_TIMESTAMP
    WHERE id = 1
  `;
}

/**
 * 递归执行任务循环
 */
async function runTaskLoop(runId, intervalMs) {
  // 检查 runId 是否有效（内存中）
  if (taskState.runId !== runId) {
    console.log(`[TASK] Run ID mismatch (expected ${runId}, got ${taskState.runId}), stopping loop`);
    return;
  }

  try {
    const currentDbState = await getTaskStateFromDB();

    // 检查 DB 状态
    if (!currentDbState.isRunning) {
      console.log("[TASK] DB state is not running, stopping loop");
      taskState.isRunning = false;
      return;
    }

    if (currentDbState.runId && currentDbState.runId !== runId) {
      console.log(`[TASK] DB Run ID mismatch (expected ${runId}, got ${currentDbState.runId}), stopping loop`);
      taskState.isRunning = false;
      return;
    }

    // 检查是否完成所有州
    if (currentDbState.completedStates >= currentDbState.totalStates) {
      console.log(`[TASK] All states completed, stopping task`);
      const finalState = {
        ...currentDbState,
        isRunning: false,
      };
      await updateTaskStateInDB(finalState);
      taskState.isRunning = false;
      return;
    }

    // 获取下一个州
    const stateList = currentDbState.stateCodes || US_STATES_ROTATION;
    const nextState = stateList[currentDbState.currentStateIndex];

    console.log(`[TASK] Processing state ${currentDbState.currentStateIndex + 1}/${currentDbState.totalStates}: ${nextState}`);

    const targetCount = currentDbState.addressesPerState ?? DEFAULT_ADDRESSES_PER_STATE;
    
    // 执行任务（串行等待）
    await executeStateTask(nextState, targetCount);

    // 任务完成后更新状态
    const updatedState = await getTaskStateFromDB();
    // 再次检查 runId，防止在执行期间被停止或重启
    if (updatedState.runId !== runId || !updatedState.isRunning) {
       console.log("[TASK] State changed during execution, stopping loop");
       return;
    }

    updatedState.completedStates++;
    updatedState.currentStateIndex = (updatedState.currentStateIndex + 1) % updatedState.totalStates;
    await updateTaskStateInDB(updatedState);

    console.log(`[TASK] Completed state ${nextState} (${updatedState.completedStates}/${updatedState.totalStates}), waiting ${intervalMs}ms...`);

    // 再次检查是否完成所有州
    if (updatedState.completedStates >= updatedState.totalStates) {
      console.log(`[TASK] All states completed, stopping task`);
      const finalState = {
        ...updatedState,
        isRunning: false,
      };
      await updateTaskStateInDB(finalState);
      taskState.isRunning = false;
      return;
    }

    // 预约下一次执行
    if (taskState.runId === runId) {
      taskState.timeoutId = setTimeout(() => {
        runTaskLoop(runId, intervalMs);
      }, intervalMs);
    }

  } catch (error) {
    console.error("[TASK] Error in task loop:", error);
    // 发生错误时，稍后重试（而不是立即停止），防止偶发错误中断整个任务
    if (taskState.runId === runId) {
       taskState.timeoutId = setTimeout(() => {
        runTaskLoop(runId, intervalMs);
      }, intervalMs);
    }
  }
}

/**
 * 执行单个州的任务
 */
async function executeStateTask(stateCode, targetCount = DEFAULT_ADDRESSES_PER_STATE) {
  const maxAttempts = targetCount * 6;
  const addresses = [];
  const seenAddresses = new Set();
  let attempts = 0;

  console.log(`[TASK] Starting batch fetch for state: ${stateCode}, target: ${targetCount} addresses`);

  try {
    while (addresses.length < targetCount && attempts < maxAttempts) {
      attempts++;

      try {
        const realAddress = await fetchRealAddress(stateCode, "US", false);

        if (realAddress) {
          const key = `${realAddress.address}|${realAddress.city}`;
          if (!seenAddresses.has(key)) {
            seenAddresses.add(key);
            addresses.push({
              state: realAddress.state,
              addressData: realAddress,
            });
            console.log(`[TASK] Fetched address ${addresses.length}/${targetCount} for ${stateCode}: ${realAddress.address}`);
          }
        }
      } catch (error) {
        console.error(`[TASK] Attempt ${attempts} error for ${stateCode}:`, error.message);
        // 单次请求异常不中断，已获取的 addresses 保留，继续下一轮
      }

      if (addresses.length < targetCount && attempts < maxAttempts) {
        await new Promise((resolve) => setTimeout(resolve, 1200));
      }
    }

    // 保存到数据库
    if (addresses.length > 0) {
      try {
        const savedData = await saveAddressesBatch(addresses);
        console.log(`[TASK] Saved ${savedData.length} addresses for state: ${stateCode}`);
        return {
          success: true,
          state: stateCode,
          fetched: addresses.length,
          saved: savedData.length,
        };
      } catch (error) {
        console.error(`[TASK] Error saving addresses for ${stateCode}:`, error.message);
        return {
          success: false,
          state: stateCode,
          error: error.message,
        };
      }
    }

    return {
      success: false,
      state: stateCode,
      error: "No addresses fetched",
    };
  } catch (outerError) {
    // 发生未预料异常时，尽力保存已获取的地址，避免数据丢失
    if (addresses.length > 0) {
      try {
        const savedData = await saveAddressesBatch(addresses);
        console.log(`[TASK] 异常后保留已获取数据: 保存 ${savedData.length} 条地址 for ${stateCode}`);
        return {
          success: true,
          state: stateCode,
          fetched: addresses.length,
          saved: savedData.length,
        };
      } catch (saveErr) {
        console.error(`[TASK] 异常后保存失败 for ${stateCode}:`, saveErr.message);
      }
    }
    console.error(`[TASK] executeStateTask 异常 for ${stateCode}:`, outerError);
    throw outerError;
  }
}

/**
 * 处理任务请求的核心逻辑
 */
async function handleTaskRequest(request) {
  try {
    const { searchParams } = new URL(request.url);
    const action = searchParams.get("action") || "start";

    // 所有操作均需校验 key
    const keyError = validateKey(searchParams);
    if (keyError) return keyError;

    if (action === "start") {
      // 从数据库获取任务状态
      const dbState = await getTaskStateFromDB();

      // 僵尸状态检测：DB 显示 running，但当前进程没有实际运行（如 serverless 重启、部署后）
      const isStale =
        dbState.isRunning &&
        !taskState.isRunning &&
        !taskState.timeoutId;

      const force = ["1", "true", "yes"].includes(
        (searchParams.get("force") || "").toLowerCase()
      );

      if (isStale) {
        console.log("[TASK] Detected stale running state (no active interval), allowing restart");
        await updateTaskStateInDB({
          ...dbState,
          isRunning: false,
          addressesPerState: dbState.addressesPerState,
        });
      }

      // 检查任务是否已在运行（排除已修复的僵尸状态）。force 时可强制停止并重启
      if (!isStale && (dbState.isRunning || taskState.isRunning)) {
        if (!force) {
          return Response.json(
            {
              success: false,
              message: "Task is already running",
              status: dbState,
              hint: "Add ?force=1 to stop and restart",
            },
            { status: 400 }
          );
        }
        if (taskState.timeoutId) {
          clearTimeout(taskState.timeoutId);
          taskState.timeoutId = null;
        }
        taskState.isRunning = false;
        await updateTaskStateInDB({ ...dbState, isRunning: false, addressesPerState: dbState.addressesPerState });
        console.log("[TASK] Force restart: stopped previous task");
      }

      // 检查是否已完成所有州。force 或指定 states 时可重新开始
      if (dbState.completedStates >= dbState.totalStates) {
        const hasStates = searchParams.get("states") != null;
        if (!force && !hasStates) {
          return Response.json(
            {
              success: false,
              message: "All states have been completed. Reset the task to start again.",
              status: dbState,
              hint: "Add ?force=1 or ?states=CA,TX to specify states to restart",
            },
            { status: 400 }
          );
        }
      }

      // 解析参数：number、states、interval（间隔秒数）
      const numberParam = searchParams.get("number");
      const number = numberParam != null
        ? Math.min(MAX_ADDRESSES_PER_STATE, Math.max(MIN_ADDRESSES_PER_STATE, parseInt(numberParam, 10) || DEFAULT_ADDRESSES_PER_STATE))
        : (dbState.addressesPerState ?? DEFAULT_ADDRESSES_PER_STATE);

      const intervalParam = searchParams.get("interval");
      const intervalSeconds = intervalParam != null
        ? Math.min(MAX_INTERVAL_SECONDS, Math.max(MIN_INTERVAL_SECONDS, parseInt(intervalParam, 10) || DEFAULT_INTERVAL_SECONDS))
        : (dbState.intervalSeconds ?? DEFAULT_INTERVAL_SECONDS);

      // 解析指定州：states=CA,TX,NY 或留空表示全部 49 州
      const statesParam = searchParams.get("states");
      const parsedStates = parseAndValidateStates(statesParam);
      const stateList = parsedStates ?? (dbState.stateCodes || US_STATES_ROTATION);
      const totalStatesCount = stateList.length;

      // 若指定了新 states 或需从头开始，则 completedStates=0
      const isNewStates = parsedStates != null;
      const completedStates = isNewStates || dbState.completedStates >= totalStatesCount
        ? 0
        : dbState.completedStates;
      const currentStateIndex = Math.min(totalStatesCount - 1, completedStates);

      // 生成本次运行的唯一 ID
      const runId = crypto.randomUUID();

      const initialState = {
        isRunning: true,
        currentStateIndex,
        completedStates,
        totalStates: totalStatesCount,
        addressesPerState: number,
        intervalSeconds,
        stateCodes: stateList,
        runId,
      };

      taskState.isRunning = true;
      taskState.runId = runId;
      await updateTaskStateInDB(initialState);

      // 立即执行当前州的任务
      const currentState = stateList[currentStateIndex];
      console.log(`[TASK] Starting scheduled task, current state: ${currentState} (${initialState.completedStates + 1}/${initialState.totalStates}), number: ${number}`);
      
      // 启动递归循环（不再使用 setInterval）
      const intervalMs = intervalSeconds * 1000;
      
      // 首次执行
      (async () => {
         await runTaskLoop(runId, intervalMs);
      })();

      return Response.json({
        success: true,
        message: "Scheduled task started",
        interval_seconds: intervalSeconds,
        total_states: initialState.totalStates,
        addresses_per_state: number,
        state_codes: stateList,
        status: {
          isRunning: true,
          currentStateIndex: initialState.currentStateIndex,
          completedStates: initialState.completedStates,
          addressesPerState: number,
          currentState: stateList[initialState.currentStateIndex],
          nextState: stateList[(initialState.currentStateIndex + 1) % initialState.totalStates],
          progress: `${initialState.completedStates}/${initialState.totalStates}`,
        },
      });
    } else if (action === "stop") {
      // 停止任务
      const dbState = await getTaskStateFromDB();
      
      if (!dbState.isRunning && !taskState.isRunning) {
        return Response.json(
          {
            success: false,
            message: "Task is not running",
          },
          { status: 400 }
        );
      }

      if (taskState.timeoutId) {
        clearTimeout(taskState.timeoutId);
        taskState.timeoutId = null;
      }

      taskState.isRunning = false;
      
      const stoppedState = {
        ...dbState,
        isRunning: false,
      };
      await updateTaskStateInDB(stoppedState);

      return Response.json({
        success: true,
        message: "Task stopped",
        status: {
          completedStates: dbState.completedStates,
          totalStates: dbState.totalStates,
          progress: `${dbState.completedStates}/${dbState.totalStates}`,
        },
      });
    } else if (action === "reset") {
      // 重置任务状态（恢复为全部 49 州）
      const resetState = {
        isRunning: false,
        currentStateIndex: 0,
        completedStates: 0,
        totalStates: US_STATES_ROTATION.length,
        stateCodes: US_STATES_ROTATION,
      };
      
      if (taskState.timeoutId) {
        clearTimeout(taskState.timeoutId);
        taskState.timeoutId = null;
      }
      
      taskState.isRunning = false;
      await updateTaskStateInDB(resetState);

      return Response.json({
        success: true,
        message: "Task state reset",
        status: resetState,
      });
    } else if (action === "status") {
      // 获取任务状态
      const dbState = await getTaskStateFromDB();
      
      return Response.json({
        success: true,
        status: {
          isRunning: dbState.isRunning || taskState.isRunning,
          currentStateIndex: dbState.currentStateIndex,
          completedStates: dbState.completedStates,
          totalStates: dbState.totalStates,
          addressesPerState: dbState.addressesPerState ?? DEFAULT_ADDRESSES_PER_STATE,
          stateCodes: dbState.stateCodes || US_STATES_ROTATION,
          currentState: (dbState.isRunning || taskState.isRunning)
            ? (dbState.stateCodes || US_STATES_ROTATION)[dbState.currentStateIndex]
            : null,
          nextState: (dbState.isRunning || taskState.isRunning)
            ? (dbState.stateCodes || US_STATES_ROTATION)[(dbState.currentStateIndex + 1) % dbState.totalStates]
            : null,
          progress: `${dbState.completedStates}/${dbState.totalStates}`,
          remaining: dbState.totalStates - dbState.completedStates,
          intervalSeconds: dbState.intervalSeconds ?? DEFAULT_INTERVAL_SECONDS,
        },
      });
    } else {
      return Response.json(
        {
          success: false,
          error: "Invalid action. Use 'start', 'stop', 'status', or 'reset'",
        },
        { status: 400 }
      );
    }
  } catch (error) {
    console.error("Error in task management:", error);
    return Response.json(
      {
        success: false,
        error: error.message || "Internal server error",
        details: process.env.NODE_ENV === "development" ? error.stack : undefined,
      },
      { status: 500 }
    );
  }
}

/**
 * POST /api/generate/task
 * 启动/停止/重置/查询任务
 */
export async function POST(request) {
  return handleTaskRequest(request);
}

/**
 * GET /api/generate/task
 * 获取任务状态或执行任务操作（通过 action 参数）
 */
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const action = searchParams.get("action");

  // 如果有 action 参数，则执行对应的任务操作
  if (action) {
    return handleTaskRequest(request);
  }

  // 否则返回 API 说明文档
  return Response.json({
    endpoint: "/api/generate/task",
    description: "定时任务管理接口，所有操作需携带正确的 key 参数",
    params: {
      key: "必填。API 密钥，用于鉴权",
      number: "可选。每州获取地址数量，默认 10，范围 1-100（仅 start 时有效）",
      interval: "可选。每州完成后的间隔秒数，默认 600，范围 10-86400（仅 start 时有效）",
      states: "可选。指定要处理的州，逗号分隔如 CA,TX,NY。留空则处理全部 49 州",
      force: "可选。force=1 时强制停止当前任务并重启",
    },
    actions: {
      start: "GET/POST ?action=start&key=xxx&number=5&states=CA,TX,NY - 启动定时任务",
      stop: "GET/POST ?action=stop&key=xxx - 停止定时任务",
      status: "GET/POST ?action=status&key=xxx - 获取任务进度",
      reset: "GET/POST ?action=reset&key=xxx - 重置任务状态",
    },
    schedule: {
      interval: "10 minutes",
      total_states: US_STATES_ROTATION.length,
    },
  });
}
