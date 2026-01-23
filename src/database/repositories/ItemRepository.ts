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
    apiId: row.apiId ?? null,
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
    apiId: result.apiId,
    name: result.name,
    imageUrl: result.imageUrl ?? null,
    imagePath: result.imagePath ?? null,
    selfCreated: result.selfCreated
  };
};

// Get item by API ID
export async function getItemByApiId(apiId: string): Promise<ItemEntity | null> {
  const db = await getDb();

  const result = await db.getFirstAsync<any>(
    'SELECT * FROM items WHERE apiId = ?;',
    [apiId]
  );

  if (!result) {
    return null;
  }

  return {
    id: result.id,
    apiId: result.apiId,
    name: result.name,
    imageUrl: result.imageUrl ?? null,
    imagePath: result.imagePath ?? null,
    selfCreated: result.selfCreated
  };
};

// Insert or update item based on API ID or update existing
export async function upsertItemFromApi(apiItem: {
  apiId: string;
  name: string;
  imageUrl?: string;
}): Promise<ItemEntity> {
  const db = await getDb();

  const existing = await getItemByApiId(apiItem.apiId);

  // Update existing item
  if (existing) {
    await db.runAsync(
      `
      UPDATE items
      SET name = ?, imageUrl = ?
      WHERE apiId = ?;
      `,
      [
        apiItem.name,
        apiItem.imageUrl ?? null,
        apiItem.apiId,
      ]
    );

    return {
      ...existing,
      name: apiItem.name,
      imageUrl: apiItem.imageUrl,
    };
  }

  // Insert new item
  const result = await db.runAsync(
    `
    INSERT INTO items (apiId, name, imageUrl)
    VALUES (?, ?, ?);
    `,
    [
      apiItem.apiId,
      apiItem.name,
      apiItem.imageUrl ?? null,
    ]
  );

  return {
    id: result.lastInsertRowId,
    apiId: apiItem.apiId,
    name: apiItem.name,
    imageUrl: apiItem.imageUrl ?? null,
    imagePath: null, // TODO: define
    selfCreated: 0
  };
};

// Create a custom item with local image
export async function createCustomItem(
  name: string,
  imagePath: string
): Promise<ItemEntity> {
  const db = await getDb();
  
  const result = await db.runAsync(
    `
    INSERT INTO items (apiId, name, imagePath, selfCreated)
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
    apiId: null,
    name: name,
    imageUrl: null,
    imagePath: imagePath,
    selfCreated: 1
  };
};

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

// delete item by ID
export async function deleteItem(id: number): Promise<void> {
  const db = await getDb();
  
  await db.runAsync(
    'DELETE FROM items WHERE id = ?;',
    [id]
  );
}

// update item name by ID
export async function updateItemName(
  id: number,
  name: string
): Promise<void> {
  const db = await getDb();

  await db.runAsync(
    `
    UPDATE items
    SET name = ?
    WHERE id = ?;
    `,
    [name, id]
  );
}