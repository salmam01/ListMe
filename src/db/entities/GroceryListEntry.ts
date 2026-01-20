import { Item } from './Item';

export interface GroceryListEntry {
  id: number;              // PK
  groceryListId: number;
  item: Item;
  purchased: boolean;
  quantity: number;
}