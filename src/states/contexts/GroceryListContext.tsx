import { createContext, useContext } from "react";
import { GroceryList } from "../../models/domain/GroceryList";
import { Item } from "../../models/domain/Item";
import { ItemEntry } from "../../models/domain/GroceryListEntry";

export type GroceryListState = {
    groceryLists: GroceryList[];
    refreshLists: () => Promise<void>;
    
    selectedList?: GroceryList;
    setSelectedList?: (list?: GroceryList) => void;

    listItems?: ItemEntry[];
    setListItems?: (items: ItemEntry[]) => void;
    refreshListItems: (listId: number) => void;

    newListName?: string;
    setNewListName?: (name: string) => void;
    
    isLoading: boolean;
    setIsLoading: (value: boolean) => void;

    isError: boolean;
    setIsError: (value: boolean) => void;

    errorMessage: string;
    setErrorMessage: (message: string) => void;
}

export const GroceryListContext 
= createContext<GroceryListState | undefined> (undefined);

export function useGroceryListContext() {
    const groceryListState = useContext(GroceryListContext);

    if (groceryListState === undefined) {
        throw new Error("useGroceryListContext must be used with a GroceryListContext.");
    }

    return groceryListState;
}