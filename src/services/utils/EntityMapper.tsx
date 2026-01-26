import { GroceryListEntity } from "../../database/entities/GroceryListEntity";
import { GroceryListEntryEntity } from "../../database/entities/GroceryListEntryEntity";
import { ItemEntity } from "../../database/entities/ItemEntity";
import { GroceryList } from "../../models/domain/GroceryList";
import { ItemEntry } from "../../models/domain/GroceryListEntry";
import { Item } from "../../models/domain/Item";

// Maps Grocery List Entity to Grocery List Domain Model
export function mapEntityToGroceryList(
    entity: GroceryListEntity
): GroceryList {
    return {
        id: entity.id,
        name: entity.name,
        items: []
    };
}

//  Maps Array of Grocery List Entities to Grocery List Domain Model
export function mapEntitiesToGroceryLists(
    entities: GroceryListEntity[]
): GroceryList[] {
    return entities.map(entity => ({
        id: entity.id,
        name: entity.name,
        items: []
    }));
}

//  Maps Array of Item Entities to Domain Model 
export function mapEntitiesToItems(
    entities: ItemEntity[]
): Item[] {
    return entities.map(entity => ({
        id: entity.id,
        sourceId: entity.sourceId ?? undefined,
        name: entity.name,
        imageUrl: entity.imageUrl ?? undefined,
        imagePath: entity.imagePath ?? undefined,
        selfCreated: entity.selfCreated === 1
    }));
}

//  Maps Array of Grocery List Entry Entities to Item Entry Domain Model
export function mapEntityEntriesToItemEntry(
    entities: GroceryListEntryEntity[]
): ItemEntry[] {
  return entities.map(entity => ({
    entryId: entity.id,
    name: entity.item.name,
    imagePath: entity.item.imagePath ?? undefined,
    selfCreated: !!entity.item.selfCreated,
    purchased: !!entity.purchased,
    quantity: entity.quantity
  }));
} 
