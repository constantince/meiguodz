// /app/api/generate/fetch/route.js
// 获取真实地址并保存到数据库的 API 端点
import { fetchRealAddress, getStates } from "@/lib/addressGenerator";
import {
  getDatabaseUrl,
  saveAddressToDatabase,
  saveAddressesBatch,
  getNextStateForRotation,
} from "../utils";

// 免税州列表（美国）
const TAX_FREE_STATES = ["AK", "DE", "MT", "NH", "OR"];

/**
 * 随机生成参数
 */
function generateRandomParams() {
  const states = getStates();
  const usStates = states.filter((s) => s.country === "US");
  const caStates = states.filter((s) => s.country === "CA");

  // 50% 概率选择美国或加拿大
  const useUS = Math.random() < 0.5;
  const statePool = useUS ? usStates : caStates;
  const randomState = statePool[Math.floor(Math.random() * statePool.length)];

  // 如果是美国，30% 概率选择免税州
  const isTaxFree =
    useUS && Math.random() < 0.3 && TAX_FREE_STATES.includes(randomState.abbr);

  return {
    country: randomState.country,
    state: randomState.abbr,
    isTaxFree: isTaxFree || false,
  };
}

/**
 * POST /api/generate/fetch
 * 获取真实地址并保存到数据库
 * Body: { country?, state?, isTaxFree? } (可选，不传则随机生成)
 */
export async function POST(request) {
  try {
    let body = {};
    try {
      body = await request.json();
    } catch (e) {
      // 如果没有 body，使用空对象
    }

    let countryCode = body.country || "US";
    let stateCode = body.state;
    let isTaxFree = body.isTaxFree || false;

    // 如果没有提供 state，使用轮询机制获取下一个州
    let rotationMode = false;
    if (!stateCode) {
      rotationMode = true;
      stateCode = await getNextStateForRotation();
      countryCode = "US"; // 轮询模式只支持美国
    } else {
      stateCode = stateCode.toUpperCase().trim();
      countryCode = countryCode.toUpperCase() === "CA" ? "CA" : "US";
    }

    // 如果是免税州，设置 isTaxFree
    if (countryCode === "US" && TAX_FREE_STATES.includes(stateCode)) {
      isTaxFree = true;
    }

    const targetCount = 10;
    const maxAttempts = targetCount * 3;
    const addresses = [];
    let attempts = 0;

    while (addresses.length < targetCount && attempts < maxAttempts) {
      attempts++;
      try {
        const realAddress = await fetchRealAddress(
          stateCode,
          countryCode,
          isTaxFree
        );

        if (realAddress) {
          addresses.push({
            state: realAddress.state,
            addressData: realAddress,
          });
        }
      } catch (error) {
        // 继续尝试
      }

      // 添加小延迟，避免请求过快
      if (addresses.length < targetCount && attempts < maxAttempts) {
        await new Promise((resolve) => setTimeout(resolve, 200));
      }
    }

    if (addresses.length === 0) {
      return Response.json(
        {
          success: false,
          error: "Failed to fetch any valid addresses",
          attempts,
        },
        { status: 500 }
      );
    }

    // 批量保存到数据库
    const savedData = await saveAddressesBatch(addresses);

    return Response.json({
      success: true,
      message: `Successfully fetched and saved ${savedData.length} addresses`,
      generated_params: {
        country: countryCode,
        state: stateCode,
        isTaxFree,
        rotation_mode: rotationMode,
      },
      statistics: {
        target: targetCount,
        fetched: addresses.length,
        saved: savedData.length,
        attempts,
        success_rate: `${((addresses.length / attempts) * 100).toFixed(1)}%`,
      },
      data: savedData,
    });
  } catch (error) {
    console.error("Error fetching real addresses:", error);
    return Response.json(
      {
        success: false,
        error: error.message || "Internal server error",
      },
      { status: 500 }
    );
  }
}

/**
 * GET /api/generate/fetch
 * 获取真实地址并保存到数据库（通过查询参数或使用轮询机制）
 * Query: ?state=CA&country=US&isTaxFree=false (可选)
 */
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    let stateCode = searchParams.get("state");
    let countryCode = searchParams.get("country") || "US";
    const isTaxFreeParam = searchParams.get("isTaxFree");

    let isTaxFree = false;
    if (isTaxFreeParam === "true" || isTaxFreeParam === "1") {
      isTaxFree = true;
    }

    // 如果没有提供 state，使用轮询机制获取下一个州
    let rotationMode = false;
    if (!stateCode) {
      rotationMode = true;
      stateCode = await getNextStateForRotation();
      countryCode = "US"; // 轮询模式只支持美国
    } else {
      stateCode = stateCode.toUpperCase().trim();
      countryCode = countryCode.toUpperCase() === "CA" ? "CA" : "US";
    }

    // 如果是免税州，设置 isTaxFree
    if (countryCode === "US" && TAX_FREE_STATES.includes(stateCode)) {
      isTaxFree = true;
    }

    const targetCount = 10;
    const maxAttempts = targetCount * 3;
    const addresses = [];
    let attempts = 0;

    while (addresses.length < targetCount && attempts < maxAttempts) {
      attempts++;
      try {
        const realAddress = await fetchRealAddress(
          stateCode,
          countryCode,
          isTaxFree
        );

        if (realAddress) {
          addresses.push({
            state: realAddress.state,
            addressData: realAddress,
          });
        }
      } catch (error) {
        // 继续尝试
      }

      // 添加小延迟，避免请求过快
      if (addresses.length < targetCount && attempts < maxAttempts) {
        await new Promise((resolve) => setTimeout(resolve, 200));
      }
    }

    if (addresses.length === 0) {
      return Response.json(
        {
          success: false,
          error: "Failed to fetch any valid addresses",
          attempts,
        },
        { status: 500 }
      );
    }

    // 批量保存到数据库
    const savedData = await saveAddressesBatch(addresses);

    return Response.json({
      success: true,
      message: `Successfully fetched and saved ${savedData.length} addresses`,
      generated_params: {
        country: countryCode,
        state: stateCode,
        isTaxFree,
        rotation_mode: rotationMode,
      },
      statistics: {
        target: targetCount,
        fetched: addresses.length,
        saved: savedData.length,
        attempts,
        success_rate: `${((addresses.length / attempts) * 100).toFixed(1)}%`,
      },
      data: savedData,
    });
  } catch (error) {
    console.error("Error fetching real addresses:", error);
    return Response.json(
      {
        success: false,
        error: error.message || "Internal server error",
      },
      { status: 500 }
    );
  }
}
