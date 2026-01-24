import React, { useState } from "react";
import { Item } from "../../models/domain/Item";
import { deleteItem, getAllItems, updateItemName } from "../../database/repositories/ItemRepository";
import { mapEntitiesToItems } from "../../services/utils/EntityMapper";
import { ItemContext } from "../ItemContext";

// TODO: fix

export function ItemProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Item[]>([]);
  const [selectedItem, setSelectedItem] = useState<Item | undefined>();
  const [isLoading, setIsLoading] = useState(false);

  const refreshItems = async () => {
    
    setIsLoading(true);

    try {
      const entities = await getAllItems();
      setItems(mapEntitiesToItems(entities));
    } 
    catch (error) {
      console.error("Failed to refresh items:", error);
    } 
    finally {
      setIsLoading(false);
    }
  };

  const deleteItemById = async (id: number) => {
    await deleteItem(id);
    setSelectedItem(undefined);
    await refreshItems();
  };

  const editItemName = async (id: number, name: string) => {
    await updateItemName(id, name);
    setSelectedItem((prev) => (prev ? { ...prev, name } : prev));
    await refreshItems();
  };

  return (
    <ItemContext.Provider
      value={{
        items,
        refreshItems,
        selectedItem,
        setSelectedItem,
        isLoading,
        setIsLoading,
        deleteItemById,
        updateItemName: editItemName,
      }}
    >
      {children}
    </ItemContext.Provider>
  );
}
