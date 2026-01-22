import React, { useEffect, useState } from 'react';
import ListsOverview from './components/groceries/ListsOverview';
import { View, StyleSheet } from 'react-native';
import AddButton from './components/buttons/AddButton';
import { useNavigation } from '@react-navigation/native';
import { GroceryList } from '../models/domain/GroceryList';
import { getAllGroceryLists } from '../database/repositories/GroceryListRepository';
import { mapEntitiesToGroceryLists } from '../services/utils/Mapper';

export default function HomeScreen() {
  const navigator = useNavigation();
  const [isLoading, setIsLoading] = useState(false);
  const [groceryLists, setGroceryLists] = useState<GroceryList[]>([]);
  const [selectedList, setSelectedList] = useState<GroceryList>();

  //  Get Grocery Lists from Database
  useEffect(() => {
    setIsLoading(true);

    const fetchGroceryLists = async () => {
      const lists = await getAllGroceryLists();
      setGroceryLists(mapEntitiesToGroceryLists(lists));

      setIsLoading(false);
    };

    fetchGroceryLists();
  }, []);

  useEffect(() => {
    navigator.navigate("ListDetailScreen") // pass the correct list when navigating
  }, [selectedList]);

  return (
      <View style={styles.container}>
        <ListsOverview
          isLoading={isLoading}
          groceryLists={groceryLists}
          onGroceryListClick={setSelectedList} 
        />
        <AddButton onClick={() => navigator.navigate("NewListScreen")} />
      </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    alignItems: 'center', 
    justifyContent: 'center', 
    padding: 10,
    backgroundColor: '#8F7FEE'
  }
});