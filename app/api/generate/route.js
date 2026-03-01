// /app/api/generate/route.js
// 生成随机地址的 API 端点

import { neon } from "@neondatabase/serverless";
import { getDatabaseUrl } from "./utils";

/**
 * GET /api/generate?state=CA
 * 从数据库随机获取一个地址
 */
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const state = searchParams.get("state");

    if (!state) {
      return Response.json(
        { error: "Missing state parameter" },
        { status: 400 }
      );
    }

    const databaseUrl = getDatabaseUrl();
    if (!databaseUrl) {
      return Response.json(
        { error: "Database URL not configured" },
        { status: 500 }
      );
    }

    const sql = neon(databaseUrl);

    // 从数据库中随机选择一个地址
    const rows = await sql`
      SELECT country, state, city, street, address
      FROM addresses
      WHERE state = ${state.toUpperCase()}
      ORDER BY RANDOM() LIMIT 1
    `;

    if (rows.length === 0) {
      return Response.json(
        { error: `No addresses found for state: ${state}` },
        { status: 404 }
      );
    }

    return Response.json({
      country: rows[0].country,
      state: rows[0].state,
      city: rows[0].city,
      street: rows[0].street,
      address: rows[0].address,
    });
  } catch (error) {
    console.error("Error fetching address:", error);
    return Response.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}

/**
 * POST /api/generate
 * 从数据库随机获取一个地址（通过 body 传递 state）
 */
export async function POST(request) {
  try {
    const body = await request.json();
    const { state } = body;

    if (!state) {
      return Response.json(
        { error: "Missing state parameter" },
        { status: 400 }
      );
    }

    const databaseUrl = getDatabaseUrl();
    if (!databaseUrl) {
      return Response.json(
        { error: "Database URL not configured" },
        { status: 500 }
      );
    }

    const sql = neon(databaseUrl);

    // 从数据库中随机选择一个地址
    const rows = await sql`
      SELECT country, state, city, street, address
      FROM addresses
      WHERE state = ${state.toUpperCase()}
      ORDER BY RANDOM() LIMIT 1
    `;

    if (rows.length === 0) {
      return Response.json(
        { error: `No addresses found for state: ${state}` },
        { status: 404 }
      );
    }

    return Response.json({
      country: rows[0].country,
      state: rows[0].state,
      city: rows[0].city,
      street: rows[0].street,
      address: rows[0].address,
    });
  } catch (error) {
    console.error("Error fetching address:", error);
    return Response.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
