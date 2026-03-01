// /app/api/generate/add/route.js
// 添加地址到数据库的 API 端点

import { getDatabaseUrl, saveAddressToDatabase } from "../utils";

/**
 * POST /api/generate/add
 * 添加地址到数据库
 * Body: { country, state, city, street, address }
 */
export async function POST(request) {
  try {
    const body = await request.json();
    const { country, state, city, street, address } = body;

    // 验证必填字段
    if (!state) {
      return Response.json(
        { error: "Missing required field: state" },
        { status: 400 }
      );
    }

    if (!city) {
      return Response.json(
        { error: "Missing required field: city" },
        { status: 400 }
      );
    }

    if (!street) {
      return Response.json(
        { error: "Missing required field: street" },
        { status: 400 }
      );
    }

    if (!address) {
      return Response.json(
        { error: "Missing required field: address" },
        { status: 400 }
      );
    }

    const stateCode = state.toUpperCase().trim();
    const countryCode = country?.toUpperCase() === "CA" ? "CA" : "US";

    const addressData = {
      country: countryCode,
      state: stateCode,
      city: city.trim(),
      street: street.trim(),
      address: address.trim(),
    };

    const savedData = await saveAddressToDatabase(stateCode, addressData);

    return Response.json(
      {
        success: true,
        message: "Address data added successfully",
        data: savedData,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error adding address:", error);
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
 * GET /api/generate/add
 * 返回接口说明
 */
export async function GET(request) {
  return Response.json({
    endpoint: "/api/generate/add",
    description: "添加地址到数据库",
    method: "POST",
    body: {
      country: "US 或 CA（可选，默认为 US）",
      state: "州代码（必填，如 CA, NY）",
      city: "城市名称（必填）",
      street: "街道信息（必填）",
      address: "完整地址（必填）",
    },
    example: {
      country: "US",
      state: "CA",
      city: "Los Angeles",
      street: "123 Main St",
      address: "123 Main St, Los Angeles, CA 90001, United States",
    },
  });
}
