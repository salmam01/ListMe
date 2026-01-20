import { getDb } from '../Database';
import { GroceryList } from '../entities/GroceryList';


// create a new grocery list
export const createGroceryList = async (
  name: string
): Promise<GroceryList> => {
  const db = await getDb();

  const result = await db.runAsync(
    'INSERT INTO grocery_lists (name) VALUES (?);',
    [name]
  );

  return {
    id: result.lastInsertRowId,
    name,
  };
};


// get all grocery lists
export const getAllGroceryLists = async (): Promise<GroceryList[]> => {
  const db = await getDb();

  const rows = await db.getAllAsync<any>(
    'SELECT * FROM grocery_lists ORDER BY id DESC;'
  );

  return rows.map(row => ({
    id: row.id,
    name: row.name,
  }));
};

// delete a grocery list by id
export const deleteGroceryList = async (
  groceryListId: number
): Promise<void> => {
  const db = await getDb();

  await db.runAsync(
    'DELETE FROM grocery_lists WHERE id = ?;',
    [groceryListId]
  );
};
