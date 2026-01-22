import { addItemToList, removeItemFromList, togglePurchased, updateQuantity, getItemsForList} from '../../database/repositories/GroceryListEntryRepository';
import * as Database from '../../database/Database';

jest.mock('../../database/Database');

describe('GroceryListEntryRepository', () => {
    const mockDb = {
        runAsync: jest.fn(),
        getAllAsync: jest.fn(),
    };

    beforeEach(() => {
        jest.clearAllMocks();
        (Database.getDb as jest.Mock).mockResolvedValue(mockDb);
    });

    describe('addItemToList', () => {
        it('should put an item to the list', async () => {
            mockDb.runAsync.mockResolvedValueOnce({});

            await addItemToList(1, 5, 2);

            expect(mockDb.runAsync).toHaveBeenCalledWith(
                expect.stringContaining('INSERT OR IGNORE INTO grocery_list_items'),
                [1, 5, 2]
            );
        });

        it('should use default quantity 1 if not specified', async () => {
            mockDb.runAsync.mockResolvedValueOnce({});

            await addItemToList(1, 5);

            expect(mockDb.runAsync).toHaveBeenCalledWith(
                expect.any(String),
                [1, 5, 1]
            );
        });
    });

    describe('removeItemFromList', () => {
        it('should remove an item from the list', async () => {
            mockDb.runAsync.mockResolvedValueOnce({});

            await removeItemFromList(3);

            expect(mockDb.runAsync).toHaveBeenCalledWith(
                'DELETE FROM grocery_list_items WHERE id = ?;',
                [3]
            );
        });
    });

    describe('togglePurchased', () => {
        it('should toggle the purchase status', async () => {
            mockDb.runAsync.mockResolvedValueOnce({});

            await togglePurchased(2);

            expect(mockDb.runAsync).toHaveBeenCalledTimes(1);

            expect(mockDb.runAsync).toHaveBeenCalledWith(
                expect.stringContaining('CASE purchased'),
                [2]
            );
        });
    });

    describe('updateQuantity', () => {
        it('should update the quantity', async () => {
            mockDb.runAsync.mockResolvedValueOnce({});

            await updateQuantity(4, 5);

            expect(mockDb.runAsync).toHaveBeenCalledWith(
                expect.stringContaining('UPDATE grocery_list_items'),
                [5, 4]
            );
        });
    });

    describe('getItemsForList', () => {
        it('should return all items for a list with correct mapping', async () => {
            const mockRows = [
                {
                    connectionId: 1,
                    groceryListId: 10,
                    purchased: 0,
                    quantity: 2,
                    itemId: 5,
                    apiId: 'api123',
                    name: 'milk',
                    imageUrl: 'https://example.com/milk.jpg',
                    imagePath: null,
                    selfCreated: 0
                },
                {
                    connectionId: 2,
                    groceryListId: 10,
                    purchased: 1,
                    quantity: 1,
                    itemId: 6,
                    apiId: null,
                    name: 'bread',
                    imageUrl: null,
                    imagePath: '/local/bread.jpg',
                    selfCreated: 1
                }
            ];
            mockDb.getAllAsync.mockResolvedValueOnce(mockRows);

            const result = await getItemsForList(10);

            expect(mockDb.getAllAsync).toHaveBeenCalledWith(
                expect.stringContaining('SELECT'),
                [10]
            );
            expect(mockDb.getAllAsync).toHaveBeenCalledWith(
                expect.stringContaining('ORDER BY gli.purchased ASC'),
                [10]
            );
            expect(result).toEqual([
                {
                    id: 1,
                    groceryListId: 10,
                    purchased: false,
                    quantity: 2,
                    item: [{
                        id: 5,
                        apiId: 'api123',
                        name: 'milk',
                        imageUrl: 'https://example.com/milk.jpg',
                        imagePath: undefined,
                        selfCreated: 0
                    }]
                },
                {
                    id: 2,
                    groceryListId: 10,
                    purchased: true,
                    quantity: 1,
                    item: [{
                        id: 6,
                        apiId: null,
                        name: 'bread',
                        imageUrl: undefined,
                        imagePath: '/local/bread.jpg',
                        selfCreated: 1
                    }]
                }
            ]);
        });

        it('should return an empty list if no items are present', async () => {
            mockDb.getAllAsync.mockResolvedValueOnce([]);

            const result = await getItemsForList(99);

            expect(result).toEqual([]);
        });
    });
});