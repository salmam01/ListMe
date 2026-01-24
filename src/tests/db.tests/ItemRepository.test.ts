import * as ItemRepository from "../../database/repositories/ItemRepository";
import * as Database from "../../database/Database";

jest.mock("../../database/Database");

describe("ItemRepository", () => {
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

  describe("getAllItems", () => {
    it("should return all items sorted by name", async () => {
      const mockRows = [
        {
          id: 1,
          sourceId: "null",
          name: "Apples",
          imageUrl: null,
          imagePath: null,
          selfCreated: 0,
        },
        {
          id: 2,
          sourceId: null,
          name: "Bananas",
          imageUrl: null,
          imagePath: "/local.jpg",
          selfCreated: 1,
        },
      ];
      mockDb.getAllAsync.mockResolvedValue(mockRows);

      const result = await ItemRepository.getAllItems();

      expect(mockDb.getAllAsync).toHaveBeenCalledWith(
        "SELECT * FROM items ORDER BY LOWER(name) ASC;",
      );
      expect(result).toEqual([
        {
          id: 1,
          sourceId: null,
          name: "Apples",
          imageUrl: null,
          imagePath: null,
          selfCreated: 0,
        },
        {
          id: 2,
          sourceId: null,
          name: "Bananas",
          imageUrl: null,
          imagePath: "/local.jpg",
          selfCreated: 1,
        },
      ]);
    });

    it("should return empty array when no items exist", async () => {
      mockDb.getAllAsync.mockResolvedValue([]);

      const result = await ItemRepository.getAllItems();

      expect(result).toEqual([]);
    });
  });

  describe("getItemById", () => {
    it("should return item when found", async () => {
      const mockItem = {
        id: 1,
        sourceId: "api-123",
        name: "Apples",
        imageUrl: "http://example.com/apple.jpg",
        imagePath: null,
        selfCreated: 0,
      };
      mockDb.getFirstAsync.mockResolvedValue(mockItem);

      const result = await ItemRepository.getItemById(1);

      expect(mockDb.getFirstAsync).toHaveBeenCalledWith(
        "SELECT * FROM items WHERE id = ?;",
        [1],
      );
      expect(result).toEqual(mockItem);
    });

    it("should return null when item not found", async () => {
      mockDb.getFirstAsync.mockResolvedValue(null);

      const result = await ItemRepository.getItemById(999);

      expect(result).toBeNull();
    });

    it("should convert null to null for optional fields", async () => {
      const mockItem = {
        id: 1,
        sourceId: null,
        name: "Item",
        imageUrl: null,
        imagePath: null,
        selfCreated: 1,
      };
      mockDb.getFirstAsync.mockResolvedValue(mockItem);

      const result = await ItemRepository.getItemById(1);

      expect(result?.imageUrl).toBeNull();
      expect(result?.imagePath).toBeNull();
    });
  });

  describe("getItemBySourceId", () => {
    it("should return item when found by sourceId", async () => {
      const mockItem = {
        id: 1,
        sourceId: "api-123",
        name: "Apples",
        imageUrl: null,
        imagePath: null,
        selfCreated: 0,
      };
      mockDb.getFirstAsync.mockResolvedValue(mockItem);

      const result = await ItemRepository.getItemBySourceId("api-123");

      expect(mockDb.getFirstAsync).toHaveBeenCalledWith(
        "SELECT * FROM items WHERE sourceId = ?;",
        ["api-123"],
      );
      expect(result).toEqual(mockItem);
    });

    it("should return null when item not found", async () => {
      mockDb.getFirstAsync.mockResolvedValue(null);

      const result = await ItemRepository.getItemBySourceId("non-existent");

      expect(result).toBeNull();
    });
  });

  describe("upsertItem", () => {
    it("should update existing item when sourceId exists", async () => {
      const existingItem = {
        id: 1,
        sourceId: "api-123",
        name: "Old Name",
        imageUrl: null,
        imagePath: null,
        selfCreated: 0,
      };
      mockDb.getFirstAsync.mockResolvedValue(existingItem);
      mockDb.runAsync.mockResolvedValue({});

      const result = await ItemRepository.upsertItem({
        sourceId: "api-123",
        name: "Updated Name",
        imageUrl: "http://new-image.jpg",
        selfCreated: false,
      });

      expect(mockDb.runAsync).toHaveBeenCalledWith(
        expect.stringContaining("UPDATE items"),
        ["Updated Name", "http://new-image.jpg", null, "api-123"],
      );
      expect(result).toEqual({
        id: 1,
        sourceId: "api-123",
        name: "Updated Name",
        imageUrl: "http://new-image.jpg",
        imagePath: undefined,
        selfCreated: 0,
      });
    });

    it("should insert new item when sourceId does not exist", async () => {
      mockDb.getFirstAsync.mockResolvedValue(null);
      mockDb.runAsync.mockResolvedValue({ lastInsertRowId: 5 });

      const result = await ItemRepository.upsertItem({
        sourceId: "api-new",
        name: "New Item",
        imageUrl: "http://image.jpg",
        imagePath: "/local.jpg",
        selfCreated: false,
      });

      expect(mockDb.runAsync).toHaveBeenCalledWith(
        expect.stringContaining("INSERT INTO items"),
        ["api-new", "New Item", "http://image.jpg", "/local.jpg", false],
      );
      expect(result).toEqual({
        id: 5,
        sourceId: "api-new",
        name: "New Item",
        imageUrl: "http://image.jpg",
        imagePath: "/local.jpg",
        selfCreated: 0,
      });
    });

    it("should handle optional fields as null when not provided", async () => {
      mockDb.getFirstAsync.mockResolvedValue(null);
      mockDb.runAsync.mockResolvedValue({ lastInsertRowId: 6 });

      await ItemRepository.upsertItem({
        sourceId: "api-minimal",
        name: "Minimal Item",
        selfCreated: true,
      });

      expect(mockDb.runAsync).toHaveBeenCalledWith(expect.anything(), [
        "api-minimal",
        "Minimal Item",
        null,
        null,
        true,
      ]);
    });
  });

  describe("createCustomItem", () => {
    it("should create a custom item with imagePath", async () => {
      mockDb.runAsync.mockResolvedValue({ lastInsertRowId: 10 });

      const result = await ItemRepository.createCustomItem(
        "Custom Item",
        "/path/to/image.jpg",
      );

      expect(mockDb.runAsync).toHaveBeenCalledWith(
        expect.stringContaining("INSERT INTO items"),
        [null, "Custom Item", "/path/to/image.jpg", 1],
      );
      expect(result).toEqual({
        id: 10,
        sourceId: null,
        name: "Custom Item",
        imageUrl: null,
        imagePath: "/path/to/image.jpg",
        selfCreated: 1,
      });
    });
  });

  describe("updateItemImage", () => {
    it("should update item image path", async () => {
      mockDb.runAsync.mockResolvedValue({});

      await ItemRepository.updateItemImage(1, "/new/path.jpg");

      expect(mockDb.runAsync).toHaveBeenCalledWith(
        expect.stringContaining("UPDATE items"),
        ["/new/path.jpg", 1],
      );
    });
  });

  describe("deleteItem", () => {
    it("should delete item by id", async () => {
      mockDb.runAsync.mockResolvedValue({});

      await ItemRepository.deleteItem(1);

      expect(mockDb.runAsync).toHaveBeenCalledWith(
        "DELETE FROM items WHERE id = ?;",
        [1],
      );
    });
  });

  describe("updateItemName", () => {
    it("should update item name", async () => {
      mockDb.runAsync.mockResolvedValue({});

      await ItemRepository.updateItemName(1, "New Name");

      expect(mockDb.runAsync).toHaveBeenCalledWith(
        expect.stringContaining("UPDATE items"),
        ["New Name", 1],
      );
    });

    it("should handle empty string as new name", async () => {
      mockDb.runAsync.mockResolvedValue({});

      await ItemRepository.updateItemName(1, "");

      expect(mockDb.runAsync).toHaveBeenCalledWith(expect.anything(), ["", 1]);
    });
  });
});
