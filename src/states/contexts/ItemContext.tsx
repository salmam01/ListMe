import { createContext, useContext } from "react";
import { Item } from "../../models/domain/Item";

export type ItemState = {
  items: Item[];
  refreshItems: () => Promise<void>;

  selectedItem?: Item;
  setSelectedItem: (item?: Item) => void;

  isLoading: boolean;
  setIsLoading: (value: boolean) => void;

  deleteItemById: (itemId: number) => Promise<void>;

  editItemName: (itemId: number, newName: string) => Promise<void>;

  isError: boolean;
  setIsError: (value: boolean) => void;

  errorMessage: string;
  setErrorMessage: (message: string) => void;

  editItemImage: (itemId: number, imagePath: string | null) => Promise<void>;
};

export const ItemContext =
  createContext<ItemState | undefined>(undefined);

export function useItemContext() {
  const itemState = useContext(ItemContext);

  if (!itemState) {
    throw new Error(
      "useItemContext must be used inside ItemProvider"
    );
  }

  return itemState;
}
