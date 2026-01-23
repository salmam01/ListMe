import { useState } from "react";
import { GroceryListContext } from "../GroceryListContext";
import { GroceryList } from "../../models/domain/GroceryList";
import { getAllGroceryLists } from "../../database/repositories/GroceryListRepository";
import { mapEntitiesToGroceryLists } from "../../services/utils/EntityMapper";
import { Item } from "../../models/domain/Item";

export function GroceryListProvider({ children }: { children: React.ReactNode }) {
  const [groceryLists, setGroceryLists] = useState<GroceryList[]>([]);
  const [selectedList, setSelectedList] = useState<GroceryList>();
  const [listItems, setListItems] = useState<Item[]>();
  const [newListName, setNewListName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const refreshLists = async () => {
    setIsLoading(true);

    const lists = await getAllGroceryLists();
    setGroceryLists(mapEntitiesToGroceryLists(lists));
    
    setIsLoading(false);
  };

  return (
    <GroceryListContext.Provider value={{
      groceryLists,
      refreshLists,
      selectedList,
      setSelectedList,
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