import { getDb } from './../Database';
import { Item } from '../entities/Item';

// get item by internal id
export const getItemById = async (id: number): Promise<Item | null> => {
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
    imageUrl: result.imageUrl ?? undefined,
  };
};

// get item by apiId
export const getItemByApiId = async (apiId: string): Promise<Item | null> => {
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
    imageUrl: result.imageUrl ?? undefined,
  };
};

// insert or update item based on apiId or update existing
export const upsertItemFromApi = async (apiItem: {
  apiId: string;
  name: string;
  imageUrl?: string;
}): Promise<Item> => {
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
    imageUrl: apiItem.imageUrl,
  };
};
