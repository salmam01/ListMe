import { useState } from "react";
import { GroceryListContext } from "../../../contexts/GroceryListContext";
import { GroceryList } from "../../../models/domain/GroceryList";
import { getAllGroceryLists } from "../../../database/repositories/GroceryListRepository";
import { mapEntitiesToGroceryLists } from "../../../services/utils/Mapper";

export function GroceryListProvider({ children }: { children: React.ReactNode }) {
  const [groceryLists, setGroceryLists] = useState<GroceryList[]>([]);
  const [selectedList, setSelectedList] = useState<GroceryList>();
  const [newListName, setNewListName] = useState('');
  const [isLoading, setIsLoading] = useState(false);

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
      newListName,
      setNewListName,
      isLoading,
      setIsLoading
    }}>
      {children}
    </GroceryListContext.Provider>
  );
}