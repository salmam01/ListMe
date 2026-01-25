import React, { useCallback, useEffect } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useGroceryListContext } from '../../states/contexts/GroceryListContext';
import { GroceryListNav } from '../../navigation/stack/GroceryListNavigator';
import { GroceryList } from '../../models/domain/GroceryList';
import { deleteAllGroceryLists } from '../../database/repositories/GroceryListRepository';
import ErrorBanner from '../components/banners/ErrorBanner';
import ListsOverview from '../components/lists/ListsOverview';
import ActionButton from '../components/buttons/ActionButton';

export default function MainListsScreen() {
  const navigator = useNavigation<GroceryListNav<'MainListsScreen'>>();
  const {
    groceryLists,
    refreshLists,
    setSelectedList,
    refreshListItems,
    isLoading,
    isError,
    setIsError,
    errorMessage,
    setErrorMessage
  } = useGroceryListContext();

  //  Get Grocery Lists from Database
  useFocusEffect(
    useCallback(() => {
      setSelectedList(undefined);
      refreshLists();
    }, [])
  );

  const fetchListItems = async (list: GroceryList) => {
    setIsError(false);

    try {
      setSelectedList(list);
      refreshListItems(list.id);
      navigator.navigate('ListDetailScreen');

    } catch (err) {
      console.error("Failed to fetch items for grocery list.");
      setErrorMessage("An error occurred.");
      setIsError(true);
    }
  }

  const deleteAllListsFromDb = async () => {
    setIsError(false);

    Alert.alert(
      "Delete All Grocery Lists",
      "Are you sure you want to delete all grocery lists?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {

            try {
              await deleteAllGroceryLists();
              refreshLists();

            } catch (err) {
              console.error("Failed to delete all grocery lists from database: ", err);
              setErrorMessage("An error occurred.");
              setIsError(true);
            }
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      {isError && 
        <ErrorBanner message={errorMessage}/>
      }

      <ListsOverview
        isLoading={isLoading}
        groceryLists={groceryLists}
        onListClicked={fetchListItems}
      />

      <ActionButton 
        style={[styles.actionButton, styles.deleteButton]}
        action="delete"
        onClick={deleteAllListsFromDb} 
      />

      <ActionButton 
        style={[styles.actionButton, styles.addButton]}
        action='add'
        onClick={() => navigator.navigate('NewListScreen')} 
      />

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
    alignItems: 'center',
  },
  deleteButton: {
    position: 'absolute',
    bottom: 20,
    left: 20,
  },
  addButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
  },
});