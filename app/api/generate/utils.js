// /app/api/generate/utils.js
// 共享的工具函数

import { neon } from "@neondatabase/serverless";

const isPostgresConnectionString = (value) => {
  if (!value || typeof value !== "string") {
    return false;
  }
  const trimmed = value.trim();
  return (
    trimmed.startsWith("postgresql://") || trimmed.startsWith("postgres://")
  );
};

// 获取数据库连接字符串的辅助函数
export function getDatabaseUrl() {
  const possibleKeys = [
    "meiguodz_DATABASE_URL",
    "DATABASE_URL",
    "meiguodz_POSTGRES_URL",
    "POSTGRES_URL",
  ];

  for (const key of possibleKeys) {
    const value = process.env[key];
    if (isPostgresConnectionString(value)) {
      return value.trim();
    }
  }

  return null;
}

// 美国50个州（排除夏威夷），按首字母排序
const US_STATES_ROTATION = [
  "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "FL", "GA",
  "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD", "MA",
  "MI", "MN", "MS", "MO", "MT", "NE", "NV", "NH", "NJ", "NM",
  "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC", "SD",
  "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY"
];

// 获取下一个轮询的州
export async function getNextStateForRotation() {
  const databaseUrl = getDatabaseUrl();

  if (!databaseUrl) {
    throw new Error("Database URL not configured");
  }

  const sql = neon(databaseUrl);

  try {
    // 创建状态表（如果不存在）
    await sql`
      CREATE TABLE IF NOT EXISTS state_rotation (
        id INTEGER PRIMARY KEY DEFAULT 1,
        current_index INTEGER DEFAULT 0,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        CONSTRAINT single_row CHECK (id = 1)
      )
    `;

    // 获取当前索引
    let result = await sql`
      SELECT current_index FROM state_rotation WHERE id = 1
    `;

    let currentIndex = 0;
    
    if (result.length === 0) {
      // 如果不存在，插入初始值
      await sql`
        INSERT INTO state_rotation (id, current_index) VALUES (1, 0)
      `;
    } else {
      currentIndex = result[0].current_index;
    }

    // 获取当前州
    const currentState = US_STATES_ROTATION[currentIndex];

    // 更新索引（循环）
    const nextIndex = (currentIndex + 1) % US_STATES_ROTATION.length;
    await sql`
      UPDATE state_rotation 
      SET current_index = ${nextIndex}, updated_at = CURRENT_TIMESTAMP 
      WHERE id = 1
    `;

    return currentState;
  } catch (error) {
    console.error("Error in state rotation:", error);
    // 如果出错，返回默认州
    return "CA";
  }
}

// 保存地址到数据库的共享函数
export async function saveAddressToDatabase(state, addressData) {
  const databaseUrl = getDatabaseUrl();

  if (!databaseUrl) {
    throw new Error("Database URL not configured");
  }

  const sql = neon(databaseUrl);

  // 提取地址数据字段
  const country = addressData.country || "US";
  const city = addressData.city || "";
  const street = addressData.street || "";
  const address = addressData.address || "";
  const finalState = addressData.state || state;

  // 插入数据到数据库（使用新的字段结构）
  const result = await sql`
    INSERT INTO addresses (country, state, city, street, address)
    VALUES (${country}, ${finalState}, ${city}, ${street}, ${address})
    RETURNING id, country, state, city, street, address
  `;

  if (result.length === 0) {
    throw new Error("Failed to insert address data");
  }

  // 构建返回对象
  const returnData = {
    id: result[0].id,
    country: result[0].country,
    state: result[0].state,
    city: result[0].city,
    street: result[0].street,
    address: result[0].address,
  };

  // 如果 created_at 字段存在，则添加到返回对象中
  if (result[0].created_at !== undefined) {
    returnData.created_at = result[0].created_at;
  }

  return returnData;
}

// 批量保存地址到数据库的共享函数
export async function saveAddressesBatch(addresses) {
  const databaseUrl = getDatabaseUrl();

  if (!databaseUrl) {
    throw new Error("Database URL not configured");
  }

  if (!addresses || addresses.length === 0) {
    return [];
  }

  const sql = neon(databaseUrl);
  const savedData = [];

  // 批量插入地址
  for (const { state, addressData } of addresses) {
    const country = addressData.country || "US";
    const city = addressData.city || "";
    const street = addressData.street || "";
    const address = addressData.address || "";
    const finalState = addressData.state || state;

    const result = await sql`
      INSERT INTO addresses (country, state, city, street, address)
      VALUES (${country}, ${finalState}, ${city}, ${street}, ${address})
      RETURNING id, country, state, city, street, address
    `;

    if (result.length > 0) {
      const item = {
        id: result[0].id,
        country: result[0].country,
        state: result[0].state,
        city: result[0].city,
        street: result[0].street,
        address: result[0].address,
      };
      if (result[0].created_at !== undefined) {
        item.created_at = result[0].created_at;
      }
      savedData.push(item);
    }
  }

  return savedData;
}
