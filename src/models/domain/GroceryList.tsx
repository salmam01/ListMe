import { Item } from "./Item";

export type GroceryList = {
    id: number;
    name: string;
    items: Item[];
};