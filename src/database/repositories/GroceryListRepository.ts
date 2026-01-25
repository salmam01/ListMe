import { getDb } from '../Database';
import { GroceryListEntity } from '../entities/GroceryListEntity';


// Create a new grocery list, DB auto increments IDs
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
}

// Get Grocery List by ID
export async function getGroceryListById(
  id: number
): Promise<GroceryListEntity | null> {
  const db = await getDb();

  const result = await db.getFirstAsync<any>(
    'SELECT * FROM grocery_lists WHERE id = ?;',
    [id]
  );

  if (!result) {
    return null;
  }

  return {
    id: result.id,
    name: result.name
  }
}

// Get all grocery lists
export async function getAllGroceryLists()
  : Promise<GroceryListEntity[]> {
  const db = await getDb();

  const rows = await db.getAllAsync<any>(
    'SELECT * FROM grocery_lists ORDER BY id DESC;'
  );

  return rows.map(row => ({
    id: row.id,
    name: row.name
  }));
}

// update item name by ID
export async function updateGroceryListName(
  id: number,
  newName: string
): Promise<void> {
  const db = await getDb();

  await db.runAsync(
    `
    UPDATE grocery_lists
    SET name = ?
    WHERE id = ?;
    `,
    [newName, id]
  );
}

// Delete a grocery list by ID
export async function deleteGroceryList(
  groceryListId: number
): Promise<void> {
  const db = await getDb();

  await db.runAsync(
    'DELETE FROM grocery_lists WHERE id = ?;',
    [groceryListId]
  );
}

//  Delete all grocery lists from database
export async function deleteAllGroceryLists(): Promise<void> {
  const db = await getDb();

  await db.runAsync(
    'DELETE FROM grocery_lists;'
  );
}