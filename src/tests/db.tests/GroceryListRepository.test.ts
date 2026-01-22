import { createGroceryList, getAllGroceryLists, deleteGroceryList } from '../../database/repositories/GroceryListRepository';
import * as Database from '../../database/Database';

jest.mock('../../database/Database');

describe('GroceryListRepository', () => {
    const mockDb = {
        runAsync: jest.fn(),
        getAllAsync: jest.fn(),
    };

    beforeEach(() => {
        jest.clearAllMocks();
        (Database.getDb as jest.Mock).mockResolvedValue(mockDb);
    });

    describe('createGroceryList', () => {
        it('should create a new grocery list', async () => {
            const mockResult = { lastInsertRowId: 1 };
            mockDb.runAsync.mockResolvedValueOnce(mockResult);

            const result = await createGroceryList('testlist');

            expect(mockDb.runAsync).toHaveBeenCalledWith(
                'INSERT INTO grocery_lists (name) VALUES (?);',
                ['testlist']
            );
            expect(result).toEqual({
                id: 1,
                name: 'testlist'
            });
        });

        it('should handle special characters in the name', async () => {
            const mockResult = { lastInsertRowId: 2 };
            mockDb.runAsync.mockResolvedValueOnce(mockResult);

            const result = await createGroceryList('testlist_!@#');

            expect(result).toEqual({
                id: 2,
                name: 'testlist_!@#'
            });
        });
    });

    describe('getAllGroceryLists', () => {
        it('should return all grocery lists', async () => {
            const mockRows = [
                { id: 2, name: 'Liste 2' },
                { id: 1, name: 'Liste 1' }
            ];
            mockDb.getAllAsync.mockResolvedValueOnce(mockRows);

            const result = await getAllGroceryLists();

            expect(mockDb.getAllAsync).toHaveBeenCalledWith(
                'SELECT * FROM grocery_lists ORDER BY id DESC;'
            );
            expect(result).toEqual(mockRows);
        });

        it('should return an empty list if no lists are present', async () => {
            mockDb.getAllAsync.mockResolvedValueOnce([]);

            const result = await getAllGroceryLists();

            expect(result).toEqual([]);
        });
    });

    describe('deleteGroceryList', () => {
        it('should delete a grocery list', async () => {
            mockDb.runAsync.mockResolvedValueOnce({});

            await deleteGroceryList(1);

            expect(mockDb.runAsync).toHaveBeenCalledWith(
                'DELETE FROM grocery_lists WHERE id = ?;',
                [1]
            );
        });
    });
});