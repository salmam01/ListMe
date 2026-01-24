import {
  mapEntitiesToItems,
  mapEntityEntriesToItems,
} from "../../services/utils/EntityMapper";
import { ItemEntity } from "../../database/entities/ItemEntity";
import { GroceryListEntryEntity } from "../../database/entities/GroceryListEntryEntity";

describe("EntityMapper", () => {

  describe("mapEntitiesToItems", () => {
    it("maps ItemEntity to Item correctly", () => {
      const entities: ItemEntity[] = [
        {
          id: 1,
          sourceId: "api-1",
          name: "Milk",
          imageUrl: null,
          imagePath: null,
          selfCreated: 1,
        },
      ];

      const result = mapEntitiesToItems(entities);

      expect(result).toEqual([
        {
          id: 1,
          sourceId: "api-1",
          name: "Milk",
          imageUrl: undefined,
          imagePath: undefined,
          selfCreated: true,
        },
      ]);
    });

    it("handles null sourceId correctly", () => {
      const entities: ItemEntity[] = [
        {
          id: 2,
          sourceId: null,
          name: "Custom Item",
          imageUrl: null,
          imagePath: null,
          selfCreated: 1,
        },
      ];

      const result = mapEntitiesToItems(entities);

      expect(result[0].sourceId).toBe("");

    });

    it("converts selfCreated flag correctly", () => {
      const entities: ItemEntity[] = [
        {
          id: 3,
          sourceId: "api-2",
          name: "Bread",
          imageUrl: null,
          imagePath: null,
          selfCreated: 0,
        },
      ];

      const result = mapEntitiesToItems(entities);

      expect(result[0].selfCreated).toBe(false);
    });
  });


  
  describe("mapEntityEntriesToItems", () => {
    it("maps GroceryListEntryEntity to Item with quantity and purchased", () => {
      const entities: GroceryListEntryEntity[] = [
        {
          id: 1,
          groceryListId: 10,
          quantity: 2,
          purchased: true,
          item: {
            id: 5,
            sourceId: "api-5",
            name: "Eggs",
            imageUrl: null,
            imagePath: null,
            selfCreated: 0,
          },
        },
      ];

      const result = mapEntityEntriesToItems(entities);

      expect(result).toEqual([
        {
          id: 5,
          sourceId: "api-5",
          name: "Eggs",
          imageUrl: undefined,
          imagePath: undefined,
          selfCreated: false,
          purchased: true,
          quantity: 2,
        },
      ]);
    });

    it("handles null sourceId in joined entity correctly", () => {
      const entities: GroceryListEntryEntity[] = [
        {
          id: 2,
          groceryListId: 11,
          quantity: 1,
          purchased: false,
          item: {
            id: 6,
            sourceId: null,
            name: "Handmade Item",
            imageUrl: null,
            imagePath: null,
            selfCreated: 1,
          },
        },
      ];

      const result = mapEntityEntriesToItems(entities);

      expect(result[0].sourceId).toBeUndefined();
      expect(result[0].selfCreated).toBe(true);
      expect(result[0].purchased).toBe(false);
    });
  });
});
