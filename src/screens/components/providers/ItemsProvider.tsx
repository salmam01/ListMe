import React, { useState } from "react";
import { ItemContext } from "../../../contexts/ItemContext";
import { Item } from "../../../models/domain/Item";
import { getAllItems } from "../../../database/repositories/ItemRepository";
import { mapEntitiesToItems } from "../../../services/utils/Mapper";
import {
  deleteItem as deleteItemRepo,
  updateItemName as updateItemNameRepo,
} from "../../../database/repositories/ItemRepository";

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

  const deleteItemById = async (id: string) => {
    await deleteItemRepo(Number(id));
    setSelectedItem(undefined);
    await refreshItems();
  };

  const updateItemName = async (id: string, name: string) => {
    await updateItemNameRepo(Number(id), name);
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
        updateItemName,

      }}
    >
      {children}
    </ItemContext.Provider>
  );
}
