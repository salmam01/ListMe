import React from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import { GroceryList } from '../../../models/domain/GroceryList';

type Props = {
  isLoading: boolean;
  groceryLists: GroceryList[];
  onGroceryListClick: (groceryList: GroceryList) => void;
}

export default function ListsOverview({ isLoading, groceryLists, onGroceryListClick }: Props) {
  if (isLoading) {
    return (
        <View style={styles.loadingContainer}>
            <ActivityIndicator size={'large'} color={'#5500dc'}/>
        </View>
    );
  }
  
  if (groceryLists.length == 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.placeholderText}>No Grocery Lists available. Click "+" to create one!</Text>
      </View>
    );
  }
  
  return (
    <FlatList 
      data={groceryLists}
      renderItem={({item: groceryList}) => 
        <Text 
          style={styles.item}
          onPress={() => onGroceryListClick(groceryList)}>
            {groceryList.name}
        </Text>}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  loadingContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center'
  },
  placeholderText: {
    fontSize: 20,
    fontStyle: 'italic',
    padding: 20,
    color: '#bab6b6',
    textAlign: 'center'
  },
  item: {
    padding: 20,
    marginTop: 20,
    minWidth: 375,
    fontSize: 25,
    textAlign: 'center',
    alignSelf: 'center',
    backgroundColor: '#FFFFFF',
    fontWeight: '500',
    borderWidth: 2,
    borderColor: '#B0B0B0',
    borderRadius: 50
  },
});
