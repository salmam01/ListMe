import * as SQLite from 'expo-sqlite';

let db: SQLite.SQLiteDatabase | null = null;

export const getDb = async (): Promise<SQLite.SQLiteDatabase> => {
  if (!db) {
    db = await SQLite.openDatabaseAsync('grocery.db');
    await db.execAsync('PRAGMA foreign_keys = ON;');
  }
  return db;
};

export const initDb = async (): Promise<void> => {
  const db = await getDb();

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS grocery_lists (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      apiId TEXT UNIQUE,
      name TEXT NOT NULL,
      imageUrl TEXT
    );

    CREATE TABLE IF NOT EXISTS grocery_list_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      groceryListId INTEGER NOT NULL,
      itemId INTEGER NOT NULL,
      purchased INTEGER DEFAULT 0,
      quantity INTEGER DEFAULT 1,
      FOREIGN KEY (groceryListId) REFERENCES grocery_lists(id) ON DELETE CASCADE,
      FOREIGN KEY (itemId) REFERENCES items(id) ON DELETE CASCADE,
      UNIQUE (groceryListId, itemId)
    );

    CREATE INDEX IF NOT EXISTS idx_gli_list
      ON grocery_list_items (groceryListId);

    CREATE INDEX IF NOT EXISTS idx_gli_item
      ON grocery_list_items (itemId);
  `);
};
