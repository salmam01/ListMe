import React, { useCallback, useEffect } from 'react';
import ListsOverview from '../components/groceryLists/ListsOverview';
import { View, StyleSheet } from 'react-native';
import ActionButton from '../components/buttons/ActionButton';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useGroceryListContext } from '../../contexts/GroceryListContext';
import { GroceryListNav } from '../../navigation/stack/GroceryListNavigator';
import { GroceryList } from '../../models/domain/GroceryList';
import { getItemsForList } from '../../database/repositories/GroceryListEntryRepository';
import { mapEntityEntriesToItems } from '../../services/utils/EntityMapper';

export default function MainListsScreen() {
  const navigator = useNavigation<GroceryListNav<'MainListsScreen'>>();
  const {
    groceryLists,
    refreshLists,
    setSelectedList,
    setListItems,
    isLoading
  } = useGroceryListContext();

  //  Get Grocery Lists from Database
  useFocusEffect(
    useCallback(() => {
      refreshLists();
    }, [])
  );

  const fetchListItems = async (list: GroceryList) => {
    try {
      setSelectedList(list);
      const itemEntities = await getItemsForList(list.id);
      setListItems(mapEntityEntriesToItems(itemEntities));

      navigator.navigate('ListDetailScreen');
    } catch (err) {
      console.error("Failed to fetch items for grocery list.");
      //  TODO: show error to user
    }
  }

  return (
    <View style={styles.container}>
      <ListsOverview
        isLoading={isLoading}
        groceryLists={groceryLists}
        onListClicked={fetchListItems}
      />
      <View style={styles.buttonContainer}>
        <ActionButton 
          style={styles.actionButton}
          textStyle={styles.actionButtonText}
          action='add'
          onClick={() => navigator.navigate('NewListScreen')} 
        />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    alignItems: 'center', 
    justifyContent: 'center', 
    padding: 10,
  },
  buttonContainer: {
      position: 'absolute',
      right: 20,
      bottom: 20,
  },
  actionButton: {
      width: 64,
      height: 64,
      borderRadius: 32,
      backgroundColor: '#FE9F4D',
      justifyContent: 'center',
      alignItems: 'center'
  },
  actionButtonText: {
      fontSize: 28,
      color: '#fff'
  }
});