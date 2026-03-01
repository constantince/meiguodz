// /app/api/generate/query/route.js
// 查询地址的 API 端点

import { neon } from "@neondatabase/serverless";
import { getDatabaseUrl } from "../utils";

/**
 * GET /api/generate/query?state=CA&limit=10&offset=0
 * 查询地址列表
 */
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const state = searchParams.get("state");
    const limit = parseInt(searchParams.get("limit") || "10", 10);
    const offset = parseInt(searchParams.get("offset") || "0", 10);
    const random = searchParams.get("random") === "true";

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
    const stateCode = state.toUpperCase().trim();
    const finalLimit = Math.min(Math.max(limit, 1), 100); // 限制在 1-100 之间
    const finalOffset = Math.max(offset, 0);

    // 查询地址列表
    let rows;
    if (random) {
      rows = await sql`
        SELECT id, country, state, city, street, address
        FROM addresses
        WHERE state = ${stateCode}
        ORDER BY RANDOM()
        LIMIT ${finalLimit}
        OFFSET ${finalOffset}
      `;
    } else {
      rows = await sql`
        SELECT id, country, state, city, street, address
        FROM addresses
        WHERE state = ${stateCode}
        ORDER BY id DESC
        LIMIT ${finalLimit}
        OFFSET ${finalOffset}
      `;
    }

    // 获取总数
    const countResult = await sql`
      SELECT COUNT(*) as total
      FROM addresses
      WHERE state = ${stateCode}
    `;
    const total = parseInt(countResult[0].total, 10);

    // 映射数据
    const data = rows.map((row) => {
      const item = {
        id: row.id,
        country: row.country,
        state: row.state,
        city: row.city,
        street: row.street,
        address: row.address,
      };
      // 如果存在时间字段，则添加
      if (row.created_at !== undefined) {
        item.created_at = row.created_at;
      }
      if (row.updated_at !== undefined) {
        item.updated_at = row.updated_at;
      }
      return item;
    });

    return Response.json({
      success: true,
      data,
      pagination: {
        total,
        limit: finalLimit,
        offset: finalOffset,
        hasMore: finalOffset + finalLimit < total,
      },
    });
  } catch (error) {
    console.error("Error querying addresses:", error);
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
 * POST /api/generate/query
 * 查询地址列表（通过 body 传递参数）
 */
export async function POST(request) {
  try {
    const body = await request.json();
    const { state, limit = 10, offset = 0, random = false } = body;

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
    const stateCode = state.toUpperCase().trim();
    const finalLimit = Math.min(Math.max(parseInt(limit, 10) || 10, 1), 100);
    const finalOffset = Math.max(parseInt(offset, 10) || 0, 0);

    // 查询地址列表
    let rows;
    if (random) {
      rows = await sql`
        SELECT id, country, state, city, street, address
        FROM addresses
        WHERE state = ${stateCode}
        ORDER BY RANDOM()
        LIMIT ${finalLimit}
        OFFSET ${finalOffset}
      `;
    } else {
      rows = await sql`
        SELECT id, country, state, city, street, address
        FROM addresses
        WHERE state = ${stateCode}
        ORDER BY id DESC
        LIMIT ${finalLimit}
        OFFSET ${finalOffset}
      `;
    }

    // 获取总数
    const countResult = await sql`
      SELECT COUNT(*) as total
      FROM addresses
      WHERE state = ${stateCode}
    `;
    const total = parseInt(countResult[0].total, 10);

    // 映射数据
    const data = rows.map((row) => {
      const item = {
        id: row.id,
        country: row.country,
        state: row.state,
        city: row.city,
        street: row.street,
        address: row.address,
      };
      if (row.created_at !== undefined) {
        item.created_at = row.created_at;
      }
      if (row.updated_at !== undefined) {
        item.updated_at = row.updated_at;
      }
      return item;
    });

    return Response.json({
      success: true,
      data,
      pagination: {
        total,
        limit: finalLimit,
        offset: finalOffset,
        hasMore: finalOffset + finalLimit < total,
      },
    });
  } catch (error) {
    console.error("Error querying addresses:", error);
    return Response.json(
      {
        success: false,
        error: error.message || "Internal server error",
      },
      { status: 500 }
    );
  }
}
