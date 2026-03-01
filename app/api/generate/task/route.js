// /app/api/generate/task/route.js
// 定时任务管理 API

import { neon } from "@neondatabase/serverless";
import { getDatabaseUrl, saveAddressesBatch } from "../utils";
import { fetchRealAddress } from "@/lib/addressGenerator";

// 美国50个州（排除夏威夷），按首字母排序
const US_STATES_ROTATION = [
  "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "FL", "GA",
  "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD", "MA",
  "MI", "MN", "MS", "MO", "MT", "NE", "NV", "NH", "NJ", "NM",
  "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC", "SD",
  "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY"
];

// 全局任务状态（用于内存中的定时器管理）
let taskState = {
  isRunning: false,
  intervalId: null,
};

const TOTAL_STATES = US_STATES_ROTATION.length;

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
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      CONSTRAINT single_row CHECK (id = 1)
    )
  `;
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
        INSERT INTO task_state (id, is_running, current_state_index, completed_states, total_states)
        VALUES (1, false, 0, 0, ${TOTAL_STATES})
      `;
      return {
        isRunning: false,
        currentStateIndex: 0,
        completedStates: 0,
        totalStates: US_STATES_ROTATION.length,
      };
    }

    return {
      isRunning: result[0].is_running,
      currentStateIndex: result[0].current_state_index,
      completedStates: result[0].completed_states,
      totalStates: result[0].total_states,
    };
  } catch (error) {
    console.error("Error getting task state from DB:", error);
    return {
      isRunning: false,
      currentStateIndex: 0,
      completedStates: 0,
      totalStates: TOTAL_STATES,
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

  await sql`
    UPDATE task_state 
    SET 
      is_running = ${state.isRunning},
      current_state_index = ${state.currentStateIndex},
      completed_states = ${state.completedStates},
      updated_at = CURRENT_TIMESTAMP
    WHERE id = 1
  `;
}

/**
 * 执行单个州的任务
 */
async function executeStateTask(stateCode) {
  const targetCount = 10;
  const maxAttempts = targetCount * 3;
  const addresses = [];
  let attempts = 0;

  console.log(`[TASK] Starting batch fetch for state: ${stateCode}, target: ${targetCount} addresses`);

  while (addresses.length < targetCount && attempts < maxAttempts) {
    attempts++;
    
    try {
      const realAddress = await fetchRealAddress(stateCode, "US", false);
      
      if (realAddress) {
        addresses.push({
          state: realAddress.state,
          addressData: realAddress,
        });
        console.log(`[TASK] Fetched address ${addresses.length}/${targetCount} for ${stateCode}: ${realAddress.address}`);
      }
    } catch (error) {
      console.error(`[TASK] Attempt ${attempts} error for ${stateCode}:`, error.message);
    }

    // 添加小延迟，避免请求过快
    if (addresses.length < targetCount && attempts < maxAttempts) {
      await new Promise((resolve) => setTimeout(resolve, 200));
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
}

/**
 * 处理任务请求的核心逻辑
 */
async function handleTaskRequest(request) {
  try {
    const { searchParams } = new URL(request.url);
    const action = searchParams.get("action") || "start";

    if (action === "start") {
      // 从数据库获取任务状态
      const dbState = await getTaskStateFromDB();

      // 检查任务是否已在运行
      if (dbState.isRunning || taskState.isRunning) {
        return Response.json(
          {
            success: false,
            message: "Task is already running",
            status: dbState,
          },
          { status: 400 }
        );
      }

      // 检查是否已完成所有州
      if (dbState.completedStates >= dbState.totalStates) {
        return Response.json(
          {
            success: false,
            message: "All states have been completed. Reset the task to start again.",
            status: dbState,
          },
          { status: 400 }
        );
      }

      // 初始化任务状态
      const initialState = {
        isRunning: true,
        currentStateIndex: dbState.completedStates, // 从已完成的位置继续
        completedStates: dbState.completedStates,
        totalStates: US_STATES_ROTATION.length,
      };

      taskState.isRunning = true;
      await updateTaskStateInDB(initialState);

      // 立即执行当前州的任务
      const currentState = US_STATES_ROTATION[initialState.currentStateIndex];
      console.log(`[TASK] Starting scheduled task, current state: ${currentState} (${initialState.completedStates + 1}/${initialState.totalStates})`);
      
      // 异步执行，不阻塞响应
      (async () => {
        try {
          const result = await executeStateTask(currentState);
          const newState = await getTaskStateFromDB();
          newState.completedStates++;
          newState.currentStateIndex = (newState.currentStateIndex + 1) % newState.totalStates;
          await updateTaskStateInDB(newState);
          console.log(`[TASK] Completed state ${currentState}:`, result);
        } catch (err) {
          console.error(`[TASK] Error executing initial task for ${currentState}:`, err);
        }
      })();

      // 设置定时器，每10分钟执行一次
      const intervalId = setInterval(async () => {
        try {
          const currentDbState = await getTaskStateFromDB();
          
          if (!currentDbState.isRunning) {
            clearInterval(intervalId);
            taskState.isRunning = false;
            taskState.intervalId = null;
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
            clearInterval(intervalId);
            taskState.intervalId = null;
            return;
          }

          // 获取下一个州
          const nextState = US_STATES_ROTATION[currentDbState.currentStateIndex];

          console.log(`[TASK] Processing state ${currentDbState.currentStateIndex + 1}/${currentDbState.totalStates}: ${nextState}`);

          const result = await executeStateTask(nextState);
          
          const updatedState = await getTaskStateFromDB();
          updatedState.completedStates++;
          updatedState.currentStateIndex = (updatedState.currentStateIndex + 1) % updatedState.totalStates;
          await updateTaskStateInDB(updatedState);
          
          console.log(`[TASK] Completed state ${nextState} (${updatedState.completedStates}/${updatedState.totalStates}):`, result);

          // 再次检查是否完成所有州
          if (updatedState.completedStates >= updatedState.totalStates) {
            console.log(`[TASK] All states completed, stopping task`);
            const finalState = {
              ...updatedState,
              isRunning: false,
            };
            await updateTaskStateInDB(finalState);
            taskState.isRunning = false;
            clearInterval(intervalId);
            taskState.intervalId = null;
          }
        } catch (error) {
          console.error("[TASK] Error in scheduled task interval:", error);
          // 发生错误时不停止任务，等待下一次尝试
        }
      }, 10 * 60 * 1000); // 10分钟 = 600,000 毫秒

      taskState.intervalId = intervalId;

      return Response.json({
        success: true,
        message: "Scheduled task started",
        interval: "10 minutes",
        total_states: initialState.totalStates,
        status: {
          isRunning: true,
          currentStateIndex: initialState.currentStateIndex,
          completedStates: initialState.completedStates,
          currentState: US_STATES_ROTATION[initialState.currentStateIndex],
          nextState: US_STATES_ROTATION[(initialState.currentStateIndex + 1) % initialState.totalStates],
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

      if (taskState.intervalId) {
        clearInterval(taskState.intervalId);
        taskState.intervalId = null;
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
      // 重置任务状态
      const resetState = {
        isRunning: false,
        currentStateIndex: 0,
        completedStates: 0,
        totalStates: US_STATES_ROTATION.length,
      };
      
      if (taskState.intervalId) {
        clearInterval(taskState.intervalId);
        taskState.intervalId = null;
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
          currentState: (dbState.isRunning || taskState.isRunning)
            ? US_STATES_ROTATION[dbState.currentStateIndex]
            : null,
          nextState: (dbState.isRunning || taskState.isRunning)
            ? US_STATES_ROTATION[(dbState.currentStateIndex + 1) % dbState.totalStates]
            : null,
          progress: `${dbState.completedStates}/${dbState.totalStates}`,
          remaining: dbState.totalStates - dbState.completedStates,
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
    description: "定时任务管理接口",
    actions: {
      start: "GET/POST /api/generate/task?action=start - 启动定时任务",
      stop: "GET/POST /api/generate/task?action=stop - 停止定时任务",
      status: "GET/POST /api/generate/task?action=status - 获取任务状态",
      reset: "GET/POST /api/generate/task?action=reset - 重置任务状态（从头开始）",
    },
    schedule: {
      interval: "10 minutes",
      total_states: US_STATES_ROTATION.length,
      estimated_duration: `${(US_STATES_ROTATION.length * 10) / 60} hours`,
    },
  });
}
