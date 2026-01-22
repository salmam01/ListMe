import React, { useEffect, useState } from 'react';
import ListsOverview from '../components/groceryLists/ListsOverview';
import { View, StyleSheet } from 'react-native';
import AddButton from '../components/buttons/AddButton';
import { useNavigation } from '@react-navigation/native';
import { GroceryList } from '../../models/domain/GroceryList';
import { getAllGroceryLists } from '../../database/repositories/GroceryListRepository';
import { mapEntitiesToGroceryLists } from '../../services/utils/Mapper';
import { GroceryListContext } from '../../contexts/GroceryListContext';
import { GroceryListNav } from '../../navigation/stack/GroceryListNavigator';

export default function MainListsScreen() {
  const navigator = useNavigation<GroceryListNav<'MainListsScreen'>>();
  const [isLoading, setIsLoading] = useState(false);
  const [groceryLists, setGroceryLists] = useState<GroceryList[]>([]);
  const [selectedList, setSelectedList] = useState<GroceryList>();
  const [newListName, setNewListName] = useState('');

  //  Get Grocery Lists from Database
  useEffect(() => {
    fetchGroceryLists();
  }, []);

  const fetchGroceryLists = async () => {
    setIsLoading(true);
    
    const lists = await getAllGroceryLists();
    setGroceryLists(mapEntitiesToGroceryLists(lists));

    setIsLoading(false);
  };

  return (
    <GroceryListContext.Provider value={{
      groceryLists,
      refreshLists: fetchGroceryLists,
      selectedList,
      setSelectedList,
      newListName,
      setNewListName
    }}>
      <View style={styles.container}>
        <ListsOverview
          isLoading={isLoading}
          groceryLists={groceryLists}
          onListClicked={(list) => {
            setSelectedList(list);
            navigator.navigate('ListDetailScreen')
          }} 
        />
        <AddButton onClick={() => navigator.navigate('NewListScreen')} />
      </View>
    </GroceryListContext.Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    alignItems: 'center', 
    justifyContent: 'center', 
    padding: 10,
  }
});