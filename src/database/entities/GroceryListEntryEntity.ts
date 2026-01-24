import { ItemEntity } from './ItemEntity';

export interface GroceryListEntryEntity {
  id: number;
  groceryListId: number;
  item: ItemEntity;
  purchased: boolean;
  quantity: number;
}