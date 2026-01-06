import { Item } from "./Item";

export type GroceryList = {
    id: string,
    name: string,
    items: [Item],
};