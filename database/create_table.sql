-- 创建 addresses 表（新结构）
-- 用于存储各州的地址数据

CREATE TABLE IF NOT EXISTS addresses (
  id SERIAL PRIMARY KEY,
  country VARCHAR(2) NOT NULL,
  state VARCHAR(2) NOT NULL,
  city VARCHAR(255) NOT NULL,
  street VARCHAR(255) NOT NULL,
  address TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 创建索引以提高查询性能
CREATE INDEX IF NOT EXISTS idx_addresses_state ON addresses(state);
CREATE INDEX IF NOT EXISTS idx_addresses_country ON addresses(country);
CREATE INDEX IF NOT EXISTS idx_addresses_country_state ON addresses(country, state);

-- 添加注释
COMMENT ON TABLE addresses IS '存储各州的地址数据';
COMMENT ON COLUMN addresses.country IS '国家代码（如 US, CA）';
COMMENT ON COLUMN addresses.state IS '州代码（如 CA, NY, TX）';
COMMENT ON COLUMN addresses.city IS '城市名';
COMMENT ON COLUMN addresses.street IS '街道地址';
COMMENT ON COLUMN addresses.address IS '完整地址';
