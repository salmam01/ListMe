import { getDb } from '../Database';
import { ItemEntity } from '../entities/ItemEntity';

export async function getAllItems(): Promise<ItemEntity[]> {
  const db = await getDb();

  const rows = await db.getAllAsync<any>(
    'SELECT * FROM items ORDER BY LOWER(name) ASC;'
  );

  // TODO: write a mapping method in parser? --> Done for Items
  return rows.map(row => ({
    id: row.id,
    sourceId: row.sourceId ?? null,
    name: row.name,
    imageUrl: row.imageUrl ?? null,
    imagePath: row.imagePath ?? null,
    selfCreated: row.selfCreated
  }));
}

// Get item by internal ID
export async function getItemById(id: number): Promise<ItemEntity | null> {
  const db = await getDb();

  const result = await db.getFirstAsync<any>(
    'SELECT * FROM items WHERE id = ?;',
    [id]
  );

  if (!result) {
    return null;
  }

  return {
    id: result.id,
    sourceId: result.sourceId,
    name: result.name,
    imageUrl: result.imageUrl ?? null,
    imagePath: result.imagePath ?? null,
    selfCreated: result.selfCreated
  };
}

// Get item by API ID
export async function getItemBySourceId(sourceId: string): Promise<ItemEntity | null> {
  const db = await getDb();

  const result = await db.getFirstAsync<any>(
    'SELECT * FROM items WHERE sourceId = ?;',
    [sourceId]
  );

  if (!result) {
    return null;
  }

  return {
    id: result.id,
    sourceId: result.sourceId,
    name: result.name,
    imageUrl: result.imageUrl ?? null,
    imagePath: result.imagePath ?? null,
    selfCreated: result.selfCreated
  };
}

// Create a custom item with local image
export async function createCustomItem(
  name: string,
  imagePath: string
): Promise<ItemEntity> {
  const db = await getDb();

  const result = await db.runAsync(
    `
    INSERT INTO items (sourceId, name, imagePath, selfCreated)
    VALUES (?, ?, ?, ?);
    `,
    [
      null,
      name,
      imagePath ?? null,
      1
    ]
  );

  return {
    id: result.lastInsertRowId,
    sourceId: null,
    name: name,
    imageUrl: null,
    imagePath: imagePath,
    selfCreated: 1
  };
}

// Returns search results for query containing only self created items
export async function searchForAllItems(query: string): Promise<ItemEntity[]> {
  const db = await getDb();

  const rows = await db.getAllAsync<any>(
    `
    SELECT *
    FROM items
    WHERE LOWER(name) LIKE LOWER(?);
    `,
    [`%${query}%`]
  );

  return rows.map(row => ({
    id: row.id,
    sourceId: row.sourceId ?? null,
    name: row.name,
    imageUrl: row.imageUrl ?? null,
    imagePath: row.imagePath ?? null,
    selfCreated: row.selfCreated
  }));
}


// Returns search results for query containing only self created items
export async function searchForSelfCreatedItems(query: string): Promise<ItemEntity[]> {
  const db = await getDb();

  const rows = await db.getAllAsync<any>(
    `
    SELECT *
    FROM items
    WHERE selfCreated = 1 AND LOWER(name) LIKE LOWER(?);
    `,
    [`%${query}%`]
  );

  return rows.map(row => ({
    id: row.id,
    sourceId: row.sourceId ?? null,
    name: row.name,
    imageUrl: row.imageUrl ?? null,
    imagePath: row.imagePath ?? null,
    selfCreated: row.selfCreated
  }));
}
export async function upsertItem(item: {
  sourceId: string | null,
  name: string,
  imageUrl?: string,
  imagePath?: string,
  selfCreated: boolean
}): Promise<ItemEntity> {
  const db = await getDb();

  let existing: ItemEntity | null = null;

  if (item.sourceId) {
    existing = await getItemBySourceId(item.sourceId);
  } else if (item.selfCreated) {
    existing = await db.getFirstAsync<ItemEntity>(
      `SELECT * FROM items WHERE selfCreated = 1 AND name = ?;`,
      [item.name]
    );
  }

  if (existing) {
    await db.runAsync(
      `UPDATE items SET name = ?, imageUrl = ?, imagePath = ? WHERE id = ?;`,
      [item.name, item.imageUrl ?? null, item.imagePath ?? null, existing.id]
    );

    return {
      ...existing,
      name: item.name,
      imageUrl: item.imageUrl,
      imagePath: item.imagePath
    };
  }

  const result = await db.runAsync(
    `INSERT INTO items (sourceId, name, imageUrl, imagePath, selfCreated)
     VALUES (?, ?, ?, ?, ?);`,
    [
      item.sourceId,
      item.name,
      item.imageUrl ?? null,
      item.imagePath ?? null,
      item.selfCreated ? 1 : 0
    ]
  );

  return {
    id: result.lastInsertRowId,
    sourceId: item.sourceId,
    name: item.name,
    imageUrl: item.imageUrl ?? undefined,
    imagePath: item.imagePath ?? undefined,
    selfCreated: item.selfCreated ? 1 : 0
  };
}

// Update item image path
export async function updateItemImage(
  id: number,
  imagePath: string
): Promise<void> {
  const db = await getDb();

  await db.runAsync(
    `
    UPDATE items
    SET imagePath = ?
    WHERE id = ?;
    `,
    [imagePath, id]
  );
}

// update item name by ID
export async function updateItemName(
  id: number,
  newName: string
): Promise<void> {
  const db = await getDb();

  await db.runAsync(
    `
    UPDATE items
    SET name = ?
    WHERE id = ?;
    `,
    [newName, id]
  );
}

// delete item by ID
export async function deleteItem(id: number): Promise<void> {
  const db = await getDb();

  await db.runAsync(
    'DELETE FROM items WHERE id = ?;',
    [id]
  );
}

// delete all items from database
export async function deleteAllItems(): Promise<void> {
  const db = await getDb();

  await db.runAsync(
    'DELETE FROM items;'
  );
}




