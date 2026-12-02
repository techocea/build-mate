import {getDatabase} from "./db";

import {
    CREATE_CATEGORIES_TABLE,
    CREATE_PRODUCTS_TABLE,
    CREATE_STOCK_MOVEMENTS_TABLE,
    CREATE_SYNC_QUEUE_TABLE,
    CREATE_PRODUCTS_INDEXES,
    CREATE_STOCK_MOVEMENTS_INDEXES,
    CREATE_SYNC_QUEUE_INDEXES,
} from "./schema";

let isInitialized = false;

export async function initializeDatabase(): Promise<void> {
    if (isInitialized) {
        return;
    }

    const db = getDatabase();

    await db.execAsync(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    ${CREATE_CATEGORIES_TABLE}
    ${CREATE_PRODUCTS_TABLE}
    ${CREATE_STOCK_MOVEMENTS_TABLE}
    ${CREATE_SYNC_QUEUE_TABLE}

    ${CREATE_PRODUCTS_INDEXES}
    ${CREATE_STOCK_MOVEMENTS_INDEXES}
    ${CREATE_SYNC_QUEUE_INDEXES}
  `);

    isInitialized = true;
}