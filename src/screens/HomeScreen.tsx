import React from 'react';
import GroceryLists from './components/GroceryLists';
import { View, StyleSheet } from 'react-native';
import AddGroceryListButton from './components/AddGroceryListButton';

export default function HomeScreen(props) {
    return (
        <View style={style.container}>
            <GroceryLists groceryLists={null}/>
            <AddGroceryListButton/>
        </View>
    );
}

const style = StyleSheet.create({
  container: { 
    flex: 1, 
    alignItems: 'center', 
    justifyContent: 'center', 
    padding: 10,
    backgroundColor: '#8F7FEE'
  }
});