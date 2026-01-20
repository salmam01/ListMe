import { getDb } from '../Database';
import { Item } from '../entities/Item';
import { GroceryListEntry } from '../entities/GroceryListEntry';


// add item to grocery list, if not already present
export const addItemToList = async (
  groceryListId: number,
  itemId: number,
  quantity: number = 1
): Promise<void> => {
  const db = await getDb();

  await db.runAsync(
    `
    INSERT OR IGNORE INTO grocery_list_items
      (groceryListId, itemId, quantity, purchased)
    VALUES (?, ?, ?, 0);
    `,
    [groceryListId, itemId, quantity]
  );
};


// remove item from grocery list
export const removeItemFromList = async (
  groceryListItemId: number
): Promise<void> => {
  const db = await getDb();

  await db.runAsync(
    'DELETE FROM grocery_list_items WHERE id = ?;',
    [groceryListItemId]
  );
};

// check or uncheck an item in a grocery list
export const togglePurchased = async (
  groceryListItemId: number
): Promise<void> => {
  const db = await getDb();

  await db.runAsync(
    `
    UPDATE grocery_list_items
    SET purchased = CASE purchased
      WHEN 0 THEN 1
      ELSE 0
    END
    WHERE id = ?;
    `,
    [groceryListItemId]
  );
};

//set quantity of an item in a grocery list
export const updateQuantity = async (
  groceryListItemId: number,
  quantity: number
): Promise<void> => {
  const db = await getDb();

  await db.runAsync(
    `
    UPDATE grocery_list_items
    SET quantity = ?
    WHERE id = ?;
    `,
    [quantity, groceryListItemId]
  );
};


// get all items for a grocery list with unchecked first and checked last
export const getItemsForList = async (
  groceryListId: number
): Promise<GroceryListEntry[]> => {
  const db = await getDb();

  const rows = await db.getAllAsync<any>(
    `
    SELECT
      gli.id                AS connectionId,
      gli.groceryListId     AS groceryListId,
      gli.purchased         AS purchased,
      gli.quantity          AS quantity,
      i.id                  AS itemId,
      i.apiId               AS apiId,
      i.name                AS name,
      i.imageUrl            AS imageUrl
    FROM grocery_list_items gli
    JOIN items i ON i.id = gli.itemId
    WHERE gli.groceryListId = ?
    ORDER BY gli.purchased ASC, i.name COLLATE NOCASE ASC;
    `,
    [groceryListId]
  );

  return rows.map(row => ({
    id: row.connectionId,
    groceryListId: row.groceryListId,
    purchased: row.purchased === 1,
    quantity: row.quantity,
    item: {
      id: row.itemId,
      apiId: row.apiId,
      name: row.name,
      imageUrl: row.imageUrl ?? undefined,
    },
  }));
};
