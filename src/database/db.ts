import * as SQLite from "expo-sqlite";

let database: SQLite.SQLiteDatabase | null = null;

export function getDatabase(): SQLite.SQLiteDatabase {
    if (!database) {
        database = SQLite.openDatabaseSync("buildmate.db");
    }

    return database;
}

export async function resetDatabase(): Promise<void> {
    const db = getDatabase();

    await db.execAsync(`
    DROP TABLE IF EXISTS categories;
    DROP TABLE IF EXISTS products;
    DROP TABLE IF EXISTS stock_movements;
    DROP TABLE IF EXISTS sync_queue;
  `);
}

export async function closeDatabase(): Promise<void> {
    if (database) {
        await database.closeAsync();
        database = null;
    }
}