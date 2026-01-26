import { useEffect, useState } from "react";
import { GroceryList } from "../../models/domain/GroceryList";
import { getAllGroceryLists } from "../../database/repositories/GroceryListRepository";
import { mapEntitiesToGroceryLists, mapEntityEntriesToItemEntry } from "../../services/utils/EntityMapper";
import { getItemsForList } from "../../database/repositories/GroceryListEntryRepository";
import { GroceryListContext } from "../contexts/GroceryListContext";
import { ItemEntry } from "../../models/domain/GroceryListEntry";

export function GroceryListProvider({ children }: { children: React.ReactNode }) {
  const [groceryLists, setGroceryLists] = useState<GroceryList[]>([]);
  const [selectedList, setSelectedList] = useState<GroceryList | undefined>(undefined);
  const [listItems, setListItems] = useState<ItemEntry[]>([]);
  const [newListName, setNewListName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const refreshLists = async () => {
    setIsError(false);
    setIsLoading(true);

    try {
      const lists = await getAllGroceryLists();
      setGroceryLists(mapEntitiesToGroceryLists(lists));

    } catch (err) {
      console.error("Failed to fetch grocery lists.", err);
      setErrorMessage("An error occurred.");
      setIsError(true);

    } finally {
      setIsLoading(false);
    }
    
  };

  const refreshListItems = async (listId: number) => {
    setIsError(false);
    setIsLoading(true);
    
    try {
      const itemEntities = await getItemsForList(listId);
      setListItems(mapEntityEntriesToItemEntry(itemEntities));

    } catch (err) {
      console.error("Failed to fetch items for list.", err);
      setErrorMessage("An error occurred.");
      setIsError(true);

    } finally {
      setIsLoading(false);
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

  return (
    <GroceryListContext.Provider value={{
      groceryLists,
      refreshLists,
      selectedList,
      setSelectedList,
      refreshListItems,
      listItems,
      setListItems,
      newListName,
      setNewListName,
      isLoading,
      setIsLoading,
      isError,
      setIsError,
      errorMessage,
      setErrorMessage
    }}>
      {children}
    </GroceryListContext.Provider>
  );
}