import * as GroceryListRepository from "../../database/repositories/GroceryListRepository";
import * as Database from "../../database/Database";

// Mock the database
jest.mock("../../database/Database");

describe("GroceryListRepository", () => {
  let mockDb: any;

  beforeEach(() => {

    jest.clearAllMocks();

    mockDb = {
      runAsync: jest.fn(),
      getFirstAsync: jest.fn(),
      getAllAsync: jest.fn(),
    };

    (Database.getDb as jest.Mock).mockResolvedValue(mockDb);
  });

  describe("createGroceryList", () => {
    it("should create a new grocery list and return it", async () => {
      const mockResult = { lastInsertRowId: 1 };
      mockDb.runAsync.mockResolvedValue(mockResult);

      const result =
        await GroceryListRepository.createGroceryList("Shopping List");

      expect(mockDb.runAsync).toHaveBeenCalledWith(
        "INSERT INTO grocery_lists (name) VALUES (?);",
        ["Shopping List"],
      );
      expect(result).toEqual({
        id: 1,
        name: "Shopping List",
      });
    });

    it("should handle empty string as name", async () => {
      const mockResult = { lastInsertRowId: 2 };
      mockDb.runAsync.mockResolvedValue(mockResult);

      const result = await GroceryListRepository.createGroceryList("");

      expect(result).toEqual({
        id: 2,
        name: "",
      });
    });
  });

  describe("getGroceryListById", () => {
    it("should return a grocery list when found", async () => {
      const mockList = { id: 1, name: "Shopping List" };
      mockDb.getFirstAsync.mockResolvedValue(mockList);

      const result = await GroceryListRepository.getGroceryListById(1);

      expect(mockDb.getFirstAsync).toHaveBeenCalledWith(
        "SELECT * FROM grocery_lists WHERE id = ?;",
        [1],
      );
      expect(result).toEqual({
        id: 1,
        name: "Shopping List",
      });
    });

    it("should return null when grocery list not found", async () => {
      mockDb.getFirstAsync.mockResolvedValue(null);

      const result = await GroceryListRepository.getGroceryListById(999);

      expect(result).toBeNull();
    });
  });

  describe("getAllGroceryLists", () => {
    it("should return all grocery lists ordered by id DESC", async () => {
      const mockLists = [
        { id: 3, name: "List C" },
        { id: 2, name: "List B" },
        { id: 1, name: "List A" },
      ];
      mockDb.getAllAsync.mockResolvedValue(mockLists);

      const result = await GroceryListRepository.getAllGroceryLists();

      expect(mockDb.getAllAsync).toHaveBeenCalledWith(
        "SELECT * FROM grocery_lists ORDER BY id DESC;",
      );
      expect(result).toEqual(mockLists);
    });

    it("should return empty array when no lists exist", async () => {
      mockDb.getAllAsync.mockResolvedValue([]);

      const result = await GroceryListRepository.getAllGroceryLists();

      expect(result).toEqual([]);
    });
  });

  describe("deleteGroceryList", () => {
    it("should delete a grocery list by id", async () => {
      mockDb.runAsync.mockResolvedValue({});

      await GroceryListRepository.deleteGroceryList(1);

      expect(mockDb.runAsync).toHaveBeenCalledWith(
        "DELETE FROM grocery_lists WHERE id = ?;",
        [1],
      );
    });

    it("should not throw error when deleting non-existent list", async () => {
      mockDb.runAsync.mockResolvedValue({});

      await expect(
        GroceryListRepository.deleteGroceryList(999),
      ).resolves.not.toThrow();
    });
  });

  describe("updateGroceryListName", () => {
    it("should update the name of a grocery list", async () => {
      mockDb.runAsync.mockResolvedValue({});

      await GroceryListRepository.updateGroceryListName(1, "Updated List");

      expect(mockDb.runAsync).toHaveBeenCalledWith(
        expect.stringContaining("UPDATE grocery_lists"),
        ["Updated List", 1],
      );
    });

    it("should handle empty string as new name", async () => {
      mockDb.runAsync.mockResolvedValue({});

      await GroceryListRepository.updateGroceryListName(1, "");

      expect(mockDb.runAsync).toHaveBeenCalledWith(
        expect.stringContaining("UPDATE grocery_lists"),
        ["", 1],
      );
    });
  });
});
