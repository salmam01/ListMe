import React, { useEffect } from 'react';
import ListsOverview from '../components/groceryLists/ListsOverview';
import { View, StyleSheet } from 'react-native';
import AddButton from '../components/buttons/AddButton';
import { useNavigation } from '@react-navigation/native';
import { useGroceryListContext } from '../../contexts/GroceryListContext';
import { GroceryListNav } from '../../navigation/stack/GroceryListNavigator';

export default function MainListsScreen() {
  const navigator = useNavigation<GroceryListNav<'MainListsScreen'>>();
  const {
    groceryLists,
    refreshLists,
    setSelectedList,
    isLoading
  } = useGroceryListContext();

  //  Get Grocery Lists from Database
  useEffect(() => {
    refreshLists();
  }, []);


  return (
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