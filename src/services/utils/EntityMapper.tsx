import { GroceryListEntity } from "../../database/entities/GroceryListEntity";
import { GroceryListEntryEntity } from "../../database/entities/GroceryListEntryEntity";
import { ItemEntity } from "../../database/entities/ItemEntity";
import { GroceryList } from "../../models/domain/GroceryList";
import { Item } from "../../models/domain/Item";

//  Maps Array of Grocery List Entities to Grocery List Domain Model
export function mapEntitiesToGroceryLists(entities: GroceryListEntity[]): GroceryList[] {
    return entities.map(entity => ({
        id: entity.id,
        name: entity.name,
        items: []
    }));
}

//  Maps Array of Item Entities to Domain Model 
export function mapEntitiesToItems(entities: ItemEntity[]): Item[] {
    return entities.map(entity => ({
        id: entity.id,
        sourceId: entity.sourceId ?? '',
        name: entity.name,
        imageUrl: entity.imageUrl ?? undefined,
        imagePath: entity.imagePath ?? undefined,
        selfCreated: entity.selfCreated === 1
    }));
}

/* export function mapEntitiesToItems(entities: ItemEntity[]): Item[] {
    return entities.map(entity => ({
        id: entity.id.toString(),
        sourceId: entity.apiId ?? entity.id.toString(),
        name: entity.name,
        image: entity.imagePath ?? entity.imageUrl ?? undefined,
        selfCreated: !!entity.selfCreated
    }));
} */

//  Maps Array of Grocery List Entry Entities to Item Domain Model
export function mapEntityEntriesToItems(entities: GroceryListEntryEntity[]): Item[] {
  return entities.map(entity => ({
    id: entity.item.id,
    sourceId: entity.item.sourceId ?? undefined,
    name: entity.item.name,
    imageUrl: entity.item.imageUrl ?? undefined,
    imagePath: entity.item.imagePath ?? undefined,
    selfCreated: entity.item.selfCreated === 1,
    purchased: entity.purchased,
    quantity: entity.quantity
  }));
} 
