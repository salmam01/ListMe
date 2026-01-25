import { getDb } from '../Database';
import { GroceryListEntryEntity } from '../entities/GroceryListEntryEntity';

// Add item to grocery list, if not already present
export async function addItemToList(
  groceryListId: number,
  itemId: number,
  quantity: number
): Promise<void> {
  const db = await getDb();

  const existing = await db.getFirstAsync<any>(
    `
    SELECT id, quantity
    FROM grocery_list_items
    WHERE groceryListId = ? AND itemId = ?;
    `,
    [groceryListId, itemId]
  );

  if (existing) {
    await db.runAsync(
      `
      UPDATE grocery_list_items
      SET quantity = quantity + ?
      WHERE id = ?;
      `,
      [quantity, existing.id]
    );
    return;
  }

  await db.runAsync(
    `
    INSERT INTO grocery_list_items
      (groceryListId, itemId, quantity, purchased)
    VALUES (?, ?, ?, 0);
    `,
    [groceryListId, itemId, quantity]
  );
}

// Check or uncheck an item in a grocery list
export async function togglePurchased(
  groceryListItemId: number
): Promise<void> {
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
}

// Set quantity of an item in a grocery list
export async function updateQuantity(
  groceryListItemId: number,
  quantity: number
): Promise<void> {
  const db = await getDb();

  await db.runAsync(
    `
    UPDATE grocery_list_items
    SET quantity = ?
    WHERE id = ?;
    `,
    [quantity, groceryListItemId]
  );
}

// Get all items for a grocery list with unchecked first and checked last
export async function getItemsForList(
  groceryListId: number
): Promise<GroceryListEntryEntity[]> {
  const db = await getDb();

  const rows = await db.getAllAsync<any>(
    `
    SELECT
      gli.id            AS connectionId,
      gli.groceryListId AS groceryListId,
      gli.purchased     AS purchased,
      gli.quantity      AS quantity,
      i.id              AS itemId,
      i.sourceId        AS sourceId,
      i.name            AS name,
      i.imageUrl        AS imageUrl,
      i.imagePath       AS imagePath,
      i.selfCreated     AS selfCreated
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
      sourceId: row.sourceId,
      name: row.name,
      imageUrl: row.imageUrl ?? undefined,
      imagePath: row.imagePath ?? undefined,
      selfCreated: row.selfCreated
    },
  }));
}

// Check if an item is already in the list
export async function checkIfItemInList(
  groceryListId: number,
  itemId: number
): Promise<GroceryListEntryEntity | null> {
  const db = await getDb();

  const row = await db.getFirstAsync<any>(
    `
    SELECT
      gli.id            AS connectionId,
      gli.groceryListId AS groceryListId,
      gli.purchased     AS purchased,
      gli.quantity      AS quantity,
      i.id              AS itemId,
      i.sourceId        AS sourceId,
      i.name            AS name,
      i.imageUrl        AS imageUrl,
      i.imagePath       AS imagePath,
      i.selfCreated     AS selfCreated
    FROM grocery_list_items gli
    JOIN items i ON i.id = gli.itemId
    WHERE gli.groceryListId = ? AND gli.itemId = ?;
    `,
    [groceryListId, itemId]
  );

  if (!row) return null;

  return {
    id: row.connectionId,
    groceryListId: row.groceryListId,
    purchased: row.purchased === 1,
    quantity: row.quantity,
    item: {
      id: row.itemId,
      sourceId: row.sourceId,
      name: row.name,
      imageUrl: row.imageUrl ?? undefined,
      imagePath: row.imagePath ?? undefined,
      selfCreated: row.selfCreated
    }
  };
}

// Remove item from grocery list
export async function removeItemFromList(
  groceryListItemId: number
): Promise<void> {
  const db = await getDb();

  await db.runAsync(
    'DELETE FROM grocery_list_items WHERE id = ?;',
    [groceryListItemId]
  );
}
