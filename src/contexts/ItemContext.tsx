import { createContext, useContext } from "react";
import { Item } from "../models/domain/Item";

export type ItemState = {
  items: Item[];
  refreshItems: () => Promise<void>;

  selectedItem?: Item;
  setSelectedItem: (item?: Item) => void;

  isLoading: boolean;
  setIsLoading: (value: boolean) => void;

  deleteItemById: (itemId: string) => Promise<void>;
  updateItemName: (itemId: string, newName: string) => Promise<void>;
  
};

export const ItemContext =
  createContext<ItemState | undefined>(undefined);

export function useItemContext() {
  const ctx = useContext(ItemContext);

  if (!ctx) {
    throw new Error(
      "useItemContext must be used inside ItemProvider"
    );
  }

  return ctx;
}
