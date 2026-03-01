# 数据库设置说明

## 创建表

### 方法 1：使用 SQL 脚本（推荐）

1. 连接到你的 Neon 数据库（可以通过 Neon Console 的 SQL Editor）
2. 执行 `create_table.sql` 文件中的 SQL 语句

```sql
CREATE TABLE IF NOT EXISTS addresses (
  id SERIAL PRIMARY KEY,
  state VARCHAR(2) NOT NULL,
  address_data JSONB NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_addresses_state ON addresses(state);
```

### 方法 2：使用 API 端点（仅开发环境）

```bash
POST /api/setup
```

**注意**：此端点仅在开发环境中可用，生产环境会被禁用。

## 表结构

- `id`: 主键，自增
- `state`: 州代码（如 CA, NY, TX），VARCHAR(2)
- `address_data`: 地址数据，JSONB 格式
- `created_at`: 创建时间
- `updated_at`: 更新时间

## 插入示例数据

```sql
INSERT INTO addresses (state, address_data) VALUES 
('CA', '{"street": "123 Main St", "city": "Los Angeles", "zip": "90001"}'::jsonb),
('NY', '{"street": "456 Broadway", "city": "New York", "zip": "10001"}'::jsonb);
```

## address_data JSON 格式

`address_data` 字段应该包含以下结构的 JSON：

```json
{
  "name": "",
  "gender": "",
  "phone": "",
  "address": "完整地址字符串",
  "state": "CA",
  "city": "城市名",
  "street": "街道地址",
  "country": "US",
  "type": "virtual"
}
```
