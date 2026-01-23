import * as SQLite from 'expo-sqlite';

let db: SQLite.SQLiteDatabase | null = null;
let dbPromise: Promise<SQLite.SQLiteDatabase> | null = null;

export async function getDb(): Promise<SQLite.SQLiteDatabase> {
  if (db) {
    return db;
  }

  if (!dbPromise) {
    dbPromise = (async () => {
      const database = await SQLite.openDatabaseAsync("listMe.db");
      await database.execAsync("PRAGMA foreign_keys = ON;");
      db = database;
      return database;
    })();
  }

  return await dbPromise;
};

export const initDb = async (): Promise<void> => {
  const db = await getDb();
  try {

    await createGroceryListsTable(db);
    await createItemsTable(db);
    await createGroceryListItemsTable(db);
    await createGroceryListsIndexTable(db);
    await createGroceryListItemsIndexTable(db);

  } catch (error) {
    console.error('Error creating tables.', error);
  }

  console.log('Database initialized successfully.');
};

export async function createGroceryListsTable(db: SQLite.SQLiteDatabase): Promise<void> {
  await db.execAsync(
    `CREATE TABLE IF NOT EXISTS grocery_lists (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL
    );`
  );
}

export async function createItemsTable(db: SQLite.SQLiteDatabase): Promise<void> {
  await db.execAsync(
    `CREATE TABLE IF NOT EXISTS items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      sourceId TEXT UNIQUE,
      name TEXT NOT NULL,
      imageUrl TEXT,
      imagePath TEXT,
      selfCreated INTEGER DEFAULT 0
    );`
  );
}

export async function createGroceryListItemsTable(db: SQLite.SQLiteDatabase): Promise<void> {
  await db.execAsync(
    `CREATE TABLE IF NOT EXISTS grocery_list_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      groceryListId INTEGER NOT NULL,
      itemId INTEGER NOT NULL,
      quantity INTEGER DEFAULT 1,
      purchased INTEGER DEFAULT 0,
      FOREIGN KEY (groceryListId) REFERENCES grocery_lists(id) ON DELETE CASCADE,
      FOREIGN KEY (itemId) REFERENCES items(id) ON DELETE CASCADE,
      UNIQUE (groceryListId, itemId)
    );`
  );
}

export async function createGroceryListsIndexTable(db: SQLite.SQLiteDatabase): Promise<void> {
  await db.execAsync(
    `CREATE INDEX IF NOT EXISTS idx_gli_list
      ON grocery_list_items (groceryListId);`
  );
}
export async function createGroceryListItemsIndexTable(db: SQLite.SQLiteDatabase): Promise<void> {
  await db.execAsync(
    `CREATE INDEX IF NOT EXISTS idx_gli_item
      ON grocery_list_items (itemId);`
  );
}