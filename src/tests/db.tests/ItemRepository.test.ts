import { getAllItems, getItemById, getItemByApiId, upsertItemFromApi } from '../../database/repositories/ItemRepository';
import * as Database from '../../database/Database';

jest.mock('../../database/Database');

describe('ItemRepository', () => {
    const mockDb = {
        runAsync: jest.fn(),
        getAllAsync: jest.fn(),
        getFirstAsync: jest.fn(),
    };

    beforeEach(() => {
        jest.clearAllMocks();
        (Database.getDb as jest.Mock).mockResolvedValue(mockDb);
    });

    describe('getAllItems', () => {
        it('should return all items', async () => {
            const mockRows = [
                {
                    id: 1,
                    apiId: 'api123',
                    name: 'milk',
                    imageUrl: 'https://example.com/milk.jpg',
                    imagePath: null,
                    selfCreated: 0
                },
                {
                    id: 2,
                    apiId: null,
                    name: 'bread',
                    imageUrl: null,
                    imagePath: '/local/bread.jpg',
                    selfCreated: 1
                }
            ];
            mockDb.getAllAsync.mockResolvedValueOnce(mockRows);

            const result = await getAllItems();

            expect(mockDb.getAllAsync).toHaveBeenCalledWith(
                'SELECT * FROM items ORDER BY name DESC;'
            );
            expect(result).toEqual([
                {
                    id: 1,
                    apiId: 'api123',
                    name: 'milk',
                    imageUrl: 'https://example.com/milk.jpg',
                    imagePath: undefined,
                    selfCreated: 0
                },
                {
                    id: 2,
                    apiId: null,
                    name: 'bread',
                    imageUrl: undefined,
                    imagePath: '/local/bread.jpg',
                    selfCreated: 1
                }
            ]);
        });

        it('should return an empty list if no items are present', async () => {
            mockDb.getAllAsync.mockResolvedValueOnce([]);

            const result = await getAllItems();

            expect(result).toEqual([]);
        });
    });

    describe('getItemById', () => {
        it('should find an item by its ID', async () => {
            const mockRow = {
                id: 1,
                apiId: 'api123',
                name: 'milk',
                imageUrl: 'https://example.com/milk.jpg',
                imagePath: null,
                selfCreated: 0
            };
            mockDb.getFirstAsync.mockResolvedValueOnce(mockRow);

            const result = await getItemById(1);

            expect(mockDb.getFirstAsync).toHaveBeenCalledWith(
                'SELECT * FROM items WHERE id = ?;',
                [1]
            );
            expect(result).toEqual({
                id: 1,
                apiId: 'api123',
                name: 'milk',
                imageUrl: 'https://example.com/milk.jpg',
                imagePath: undefined,
                selfCreated: 0
            });
        });

        it('should return null if item is not found', async () => {
            mockDb.getFirstAsync.mockResolvedValueOnce(null);

            const result = await getItemById(999);

            expect(result).toBeNull();
        });
    });

    describe('getItemByApiId', () => {
        it('should find an item by its API ID', async () => {
            const mockRow = {
                id: 1,
                apiId: 'api123',
                name: 'milk',
                imageUrl: 'https://example.com/milk.jpg',
                imagePath: null,
                selfCreated: 0
            };
            mockDb.getFirstAsync.mockResolvedValueOnce(mockRow);

            const result = await getItemByApiId('api123');

            expect(mockDb.getFirstAsync).toHaveBeenCalledWith(
                'SELECT * FROM items WHERE apiId = ?;',
                ['api123']
            );
            expect(result).toEqual({
                id: 1,
                apiId: 'api123',
                name: 'milk',
                imageUrl: 'https://example.com/milk.jpg',
                imagePath: undefined,
                selfCreated: 0
            });
        });

        it('should return null if item is not found', async () => {
            mockDb.getFirstAsync.mockResolvedValueOnce(null);

            const result = await getItemByApiId('nonexistent');

            expect(result).toBeNull();
        });
    });

    describe('upsertItemFromApi', () => {
        it('should create a new item if it does not exist', async () => {
            mockDb.getFirstAsync.mockResolvedValueOnce(null);
            mockDb.runAsync.mockResolvedValueOnce({ lastInsertRowId: 5 });

            const apiItem = {
                apiId: 'new123',
                name: 'cheese',
                imageUrl: 'https://example.com/cheese.jpg'
            };

            const result = await upsertItemFromApi(apiItem);

            expect(mockDb.runAsync).toHaveBeenCalledWith(
                expect.stringContaining('INSERT INTO items'),
                ['new123', 'cheese', 'https://example.com/cheese.jpg']
            );
            expect(result).toEqual({
                id: 5,
                apiId: 'new123',
                name: 'cheese',
                imageUrl: 'https://example.com/cheese.jpg',
                imagePath: undefined,
                selfCreated: 0
            });
        });

        it('should update an existing item', async () => {
            const existingItem = {
                id: 1,
                apiId: 'api123',
                name: 'old milk',
                imageUrl: 'https://example.com/old-milk.jpg',
                imagePath: null,
                selfCreated: 0
            };
            mockDb.getFirstAsync.mockResolvedValueOnce(existingItem);
            mockDb.runAsync.mockResolvedValueOnce({});

            const apiItem = {
                apiId: 'api123',
                name: 'New Milk',
                imageUrl: 'https://example.com/new-milk.jpg'
            };

            const result = await upsertItemFromApi(apiItem);

            expect(mockDb.runAsync).toHaveBeenCalledWith(
                expect.stringContaining('UPDATE items'),
                ['New Milk', 'https://example.com/new-milk.jpg', 'api123']
            );
            expect(result).toEqual({
                id: 1,
                apiId: 'api123',
                name: 'New Milk',
                imageUrl: 'https://example.com/new-milk.jpg',
                imagePath: undefined,
                selfCreated: 0
            });
        });

        it('should handle missing imageUrl gracefully', async () => {
            mockDb.getFirstAsync.mockResolvedValueOnce(null);
            mockDb.runAsync.mockResolvedValueOnce({ lastInsertRowId: 6 });

            const apiItem = {
                apiId: 'new456',
                name: 'Product without image'
            };

            const result = await upsertItemFromApi(apiItem);

            expect(mockDb.runAsync).toHaveBeenCalledWith(
                expect.stringContaining('INSERT INTO items'),
                ['new456', 'Product without image', null]
            );
            expect(result.imageUrl).toBeUndefined();
        });
    });
});