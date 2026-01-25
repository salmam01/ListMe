import React, { useEffect, useState } from "react";
import { Item } from "../../models/domain/Item";
import {
  deleteItem,
  getAllItems,
  updateItemImage,
  updateItemName,
} from "../../database/repositories/ItemRepository";
import { mapEntitiesToItems } from "../../services/utils/EntityMapper";
import { ItemContext } from "../contexts/ItemContext";

export function ItemProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Item[]>([]);
  const [selectedItem, setSelectedItem] = useState<Item | undefined>();
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const refreshItems = async () => {
    setIsError(false);
    setIsLoading(true);

    try {
      const entities = await getAllItems();
      setItems(mapEntitiesToItems(entities));

    } catch (error) {
      console.error("Failed to refresh items:", error);
      setErrorMessage("An error occurred.");
      setIsError(true);

    } finally {
      setIsLoading(false);
    }
  };

  const deleteItemById = async (id: number) => {
    setIsError(false);

    try {
      await deleteItem(id);
      setSelectedItem(undefined);
      await refreshItems();

    } catch (err) {
      console.error("Failed to delete item:", err);
      setErrorMessage("Failed to delete item.");
      setIsError(true);
    }
  };

  const editItemName = async (id: number, name: string) => {
    setIsError(false);

    try {
      await updateItemName(id, name);
      setSelectedItem((prev) => (prev ? { ...prev, name } : prev));
      await refreshItems();

    } catch (err) {
      console.error("Failed to edit item name:", err);
      setErrorMessage("Failed to edit item name.");
      setIsError(true);
    }
  };

  // Show error toast for 5 seconds
  useEffect(() => {
    if (!isError) return;

    const timer = setTimeout(() => {
      setIsError(false);
      setErrorMessage('');
    }, 5000);

    return () => clearTimeout(timer);
  }, [isError]);


  const editItemImage = async (itemId: number, imagePath: string | null) => {
    setIsError(false);

    try {
      await updateItemImage(itemId, imagePath);
      setSelectedItem((prev) => (prev ? { ...prev, imagePath } : prev));
      
    } catch (err) {
      console.error("Failed to edit item image:", err);
      setErrorMessage("Failed to edit item image.");
      setIsError(true);
    }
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
        editItemName,
        isError,
        setIsError,
        errorMessage,
        setErrorMessage,
        editItemImage,
      }}
    >
      {children}
    </ItemContext.Provider>
  );
}
