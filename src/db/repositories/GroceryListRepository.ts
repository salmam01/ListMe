import { getDb } from '../Database';
import { GroceryListEntity } from '../entities/GroceryListEntity';


// Create a new grocery list
export async function createGroceryList(
  name: string
): Promise<GroceryListEntity> {
  const db = await getDb();

  const result = await db.runAsync(
    'INSERT INTO grocery_lists (name) VALUES (?);',
    [name]
  );

  return {
    id: result.lastInsertRowId,
    name
  };
};


// Get all grocery lists
export async function getAllGroceryLists(): Promise<GroceryListEntity[]> {
  const db = await getDb();

  const rows = await db.getAllAsync<any>(
    'SELECT * FROM grocery_lists ORDER BY id DESC;'
  );

  return rows.map(row => ({
    id: row.id,
    name: row.name
  }));
};

// Delete a grocery list by ID
export async function deleteGroceryList(
  groceryListId: number
): Promise<void> {
  const db = await getDb();

  await db.runAsync(
    'DELETE FROM grocery_lists WHERE id = ?;',
    [groceryListId]
  );
};
