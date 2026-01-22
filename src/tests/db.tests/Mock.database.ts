// -----------------------------------------
// Mocking a database for testing purposes2
// -----------------------------------------
//
export type Db = {
  execAsync: jest.Mock;
  runAsync: jest.Mock;
  getAllAsync: jest.Mock;
  getFirstAsync: jest.Mock;
};

// Singleton mock database instance
let db: Db | null = null;

export async function getDb(): Promise<Db> {
  if (!db) {
    db = {
      execAsync: jest.fn(),
      runAsync: jest.fn(),
      getAllAsync: jest.fn(),
      getFirstAsync: jest.fn(),
    };
  }
  return db;
}

// Initialize the database (create tables if they don't exist)
export async function initDb(): Promise<void> {
  const db = await getDb();
  await db.execAsync("CREATE TABLE IF NOT EXISTS items (...)");
}

// get all items from the database
export async function getAllItems() {
  const db = await getDb();
  return db.getAllAsync("SELECT * FROM items");
}

// get item by id
export async function getItemById(id: number) {
  const db = await getDb();
  return db.getFirstAsync("SELECT * FROM items WHERE id = ?", [id]);
}
