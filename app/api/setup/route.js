// /app/api/setup/route.js
// 数据库设置 API（仅用于开发环境）

import { neon } from "@neondatabase/serverless";
import { getDatabaseUrl } from "../generate/utils";

/**
 * GET /api/setup
 * 创建数据库表（仅用于开发环境）
 */
export async function GET(request) {
  // 仅允许在开发环境使用
  if (process.env.NODE_ENV === "production") {
    return Response.json(
      { error: "This endpoint is only available in development mode" },
      { status: 403 }
    );
  }

  try {
    const databaseUrl = getDatabaseUrl();
    if (!databaseUrl) {
      return Response.json(
        { error: "Database URL not configured" },
        { status: 500 }
      );
    }

    const sql = neon(databaseUrl);

    // 创建 addresses 表
    await sql`
      CREATE TABLE IF NOT EXISTS addresses (
        id SERIAL PRIMARY KEY,
        country VARCHAR(2) NOT NULL,
        state VARCHAR(2) NOT NULL,
        city VARCHAR(255) NOT NULL,
        street VARCHAR(255) NOT NULL,
        address TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;

    // 创建索引
    await sql`
      CREATE INDEX IF NOT EXISTS idx_addresses_state ON addresses(state)
    `;

    await sql`
      CREATE INDEX IF NOT EXISTS idx_addresses_country ON addresses(country)
    `;

    await sql`
      CREATE INDEX IF NOT EXISTS idx_addresses_country_state ON addresses(country, state)
    `;

    // 创建 task_state 表（定时任务状态）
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

    return Response.json({
      success: true,
      message: "Database tables created successfully",
      tables: ["addresses", "task_state"],
      indexes: ["idx_addresses_state", "idx_addresses_country", "idx_addresses_country_state"],
    });
  } catch (error) {
    console.error("Error setting up database:", error);
    return Response.json(
      {
        success: false,
        error: error.message || "Internal server error",
      },
      { status: 500 }
    );
  }
}
