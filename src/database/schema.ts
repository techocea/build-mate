export const CREATE_USER_PROFILES_TABLE = `
  CREATE TABLE IF NOT EXISTS user_profiles (
    id TEXT PRIMARY KEY,
    clerk_user_id TEXT NOT NULL UNIQUE,
    store_id TEXT NOT NULL,
    full_name TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'admin',
    is_active INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );
`;

export const CREATE_CATEGORIES_TABLE = `
  CREATE TABLE IF NOT EXISTS categories (
    id TEXT PRIMARY KEY,
    owner_id TEXT NOT NULL,
    store_id TEXT NOT NULL,
    name TEXT NOT NULL,
    parent_id TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    deleted_at TEXT
  );
`;

export const CREATE_PRODUCTS_TABLE = `
  CREATE TABLE IF NOT EXISTS products (
    id TEXT PRIMARY KEY,
    owner_id TEXT NOT NULL,
    store_id TEXT NOT NULL,
    name TEXT NOT NULL,
    sku TEXT NOT NULL,
    brand TEXT,
    category_id TEXT,
    unit TEXT NOT NULL DEFAULT 'unit',
    cost_price REAL,
    selling_price REAL NOT NULL,
    tax_rate REAL NOT NULL DEFAULT 0,
    barcode TEXT,
    description TEXT,
    image_url TEXT,
    is_active INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    deleted_at TEXT
  );
`;

export const CREATE_STOCK_MOVEMENTS_TABLE = `
  CREATE TABLE IF NOT EXISTS stock_movements (
    id TEXT PRIMARY KEY,
    owner_id TEXT NOT NULL,
    store_id TEXT NOT NULL,
    product_id TEXT NOT NULL,
    movement_type TEXT NOT NULL,
    quantity REAL NOT NULL,
    unit_cost REAL,
    reference_type TEXT,
    reference_id TEXT,
    note TEXT,
    occurred_at TEXT NOT NULL,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    deleted_at TEXT
  );
`;

export const CREATE_SYNC_QUEUE_TABLE = `
  CREATE TABLE IF NOT EXISTS sync_queue (
    id TEXT PRIMARY KEY,
    table_name TEXT NOT NULL,
    record_id TEXT NOT NULL,
    operation TEXT NOT NULL,
    payload TEXT NOT NULL,
    created_at TEXT NOT NULL,
    retry_count INTEGER NOT NULL DEFAULT 0,
    last_error TEXT
  );
`;

export const CREATE_PRODUCTS_INDEXES = `
  CREATE INDEX IF NOT EXISTS idx_products_name
  ON products (name);

  CREATE INDEX IF NOT EXISTS idx_products_sku
  ON products (sku);

  CREATE INDEX IF NOT EXISTS idx_products_store_id
  ON products (store_id);

  CREATE INDEX IF NOT EXISTS idx_products_category_id
  ON products (category_id);
`;

export const CREATE_STOCK_MOVEMENTS_INDEXES = `
  CREATE INDEX IF NOT EXISTS idx_stock_movements_product_id
  ON stock_movements (product_id);

  CREATE INDEX IF NOT EXISTS idx_stock_movements_store_id
  ON stock_movements (store_id);
`;

export const CREATE_SYNC_QUEUE_INDEXES = `
  CREATE INDEX IF NOT EXISTS idx_sync_queue_created_at
  ON sync_queue (created_at);
`;