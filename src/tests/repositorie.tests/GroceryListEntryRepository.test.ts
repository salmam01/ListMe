import * as GroceryListEntryRepository from "../../database/repositories/GroceryListEntryRepository";
import * as Database from "../../database/Database";

jest.mock("../../database/Database");

describe("GroceryListEntryRepository", () => {
  let mockDb: any;

  beforeEach(() => {
    jest.clearAllMocks();

    mockDb = {
      runAsync: jest.fn(),
      getAllAsync: jest.fn(),
      getFirstAsync: jest.fn(),
    };

    (Database.getDb as jest.Mock).mockResolvedValue(mockDb);
  });

  describe("addItemToList", () => {
    it("should add item with default quantity", async () => {
      mockDb.runAsync.mockResolvedValue({});

      await GroceryListEntryRepository.addItemToList(1, 10, 10);

      expect(mockDb.runAsync).toHaveBeenCalledWith(
        expect.stringContaining("INSERT INTO grocery_list_items"),
        [1, 10, 10],
      );
    });

    it("should add item with custom quantity", async () => {
      mockDb.runAsync.mockResolvedValue({});

      await GroceryListEntryRepository.addItemToList(1, 10, 5);

      expect(mockDb.runAsync).toHaveBeenCalledWith(
        expect.stringContaining("INSERT INTO grocery_list_items"),
        [1, 10, 5],
      );
    });

    it("should set purchased to 0 for new items", async () => {
      mockDb.runAsync.mockResolvedValue({});

      await GroceryListEntryRepository.addItemToList(1, 10, 3);

      expect(mockDb.runAsync).toHaveBeenCalledWith(
        expect.stringContaining("VALUES (?, ?, ?, 0)"),
        [1, 10, 3],
      );
    });
  });

  describe("removeItemFromList", () => {
    it("should remove item from grocery list", async () => {
      mockDb.runAsync.mockResolvedValue({});

      await GroceryListEntryRepository.removeItemFromList(5);

      expect(mockDb.runAsync).toHaveBeenCalledWith(
        "DELETE FROM grocery_list_items WHERE id = ?;",
        [5],
      );
    });
  });

  describe("togglePurchased", () => {
    it("should toggle purchased status", async () => {
      mockDb.runAsync.mockResolvedValue({});

      await GroceryListEntryRepository.togglePurchased(5);

      expect(mockDb.runAsync).toHaveBeenCalledWith(
        expect.stringContaining("UPDATE grocery_list_items"),
        [5],
      );
      expect(mockDb.runAsync).toHaveBeenCalledWith(
        expect.stringContaining("CASE purchased"),
        [5],
      );
    });
  });

  describe("updateQuantity", () => {
    it("should update quantity of an item", async () => {
      mockDb.runAsync.mockResolvedValue({});

      await GroceryListEntryRepository.updateQuantity(5, 10);

      expect(mockDb.runAsync).toHaveBeenCalledWith(
        expect.stringContaining("UPDATE grocery_list_items"),
        [10, 5],
      );
    });

    it("should handle quantity of 0", async () => {
      mockDb.runAsync.mockResolvedValue({});

      await GroceryListEntryRepository.updateQuantity(5, 0);

      expect(mockDb.runAsync).toHaveBeenCalledWith(expect.anything(), [0, 5]);
    });
  });

  describe("getItemsForList", () => {
    it("should return mapped items with unpurchased first", async () => {
      const mockRows = [
        {
          connectionId: 1,
          groceryListId: 1,
          purchased: 0,
          quantity: 2,
          itemId: 10,
          sourceId: "api-123",
          name: "Apples",
          imageUrl: "http://example.com/apple.jpg",
          imagePath: null,
          selfCreated: 0,
        },
        {
          connectionId: 2,
          groceryListId: 1,
          purchased: 1,
          quantity: 1,
          itemId: 11,
          sourceId: null,
          name: "Bananas",
          imageUrl: null,
          imagePath: "/local/banana.jpg",
          selfCreated: 1,
        },
      ];
      mockDb.getAllAsync.mockResolvedValue(mockRows);

      const result = await GroceryListEntryRepository.getItemsForList(1);

      expect(mockDb.getAllAsync).toHaveBeenCalledWith(
        expect.stringContaining("ORDER BY gli.purchased ASC"),
        [1],
      );
      expect(result).toEqual([
        {
          id: 1,
          groceryListId: 1,
          purchased: false,
          quantity: 2,
          item: {
            id: 10,
            sourceId: "api-123",
            name: "Apples",
            imageUrl: "http://example.com/apple.jpg",
            imagePath: undefined,
            selfCreated: 0,
          },
        },
        {
          id: 2,
          groceryListId: 1,
          purchased: true,
          quantity: 1,
          item: {
            id: 11,
            sourceId: null,
            name: "Bananas",
            imageUrl: undefined,
            imagePath: "/local/banana.jpg",
            selfCreated: 1,
          },
        },
      ]);
    });

    it("should return empty array when no items exist", async () => {
      mockDb.getAllAsync.mockResolvedValue([]);

      const result = await GroceryListEntryRepository.getItemsForList(1);

      expect(result).toEqual([]);
    });

    it("should convert null values to undefined for optional fields", async () => {
      const mockRows = [
        {
          connectionId: 1,
          groceryListId: 1,
          purchased: 0,
          quantity: 1,
          itemId: 10,
          sourceId: null,
          name: "Item",
          imageUrl: null,
          imagePath: null,
          selfCreated: 1,
        },
      ];
      mockDb.getAllAsync.mockResolvedValue(mockRows);

      const result = await GroceryListEntryRepository.getItemsForList(1);

      expect(result[0].item.imageUrl).toBeUndefined();
      expect(result[0].item.imagePath).toBeUndefined();
    });
  });
});
