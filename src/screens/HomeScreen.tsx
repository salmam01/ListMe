import React from 'react';
import GroceryLists from './components/GroceryLists';
import { View, StyleSheet } from 'react-native';
import AddGroceryListButton from './components/AddGroceryListButton';
import { useNavigation } from '@react-navigation/native';

export default function HomeScreen(props) {
    const navigator = useNavigation();

    return (
        <View style={styles.container}>
            <GroceryLists groceryLists={null} />
            <AddGroceryListButton onClick={() => navigator.navigate("CreateGroceryList")} />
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