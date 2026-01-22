import { ItemEntity } from './ItemEntity';

export interface GroceryListEntryEntity {
  id: number;              // PK
  groceryListId: number;
  item: ItemEntity[];
  purchased: boolean;
  quantity: number;
}