import { ItemEntry } from "./GroceryListEntry";

export type GroceryList = {
    id: number;
    name: string;
    items?: ItemEntry[];
};