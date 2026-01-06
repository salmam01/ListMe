import React, { useState } from 'react';
import GroceryLists from './components/groceries/GroceryLists';
import { View, StyleSheet } from 'react-native';
import AddButton from './components/buttons/AddButton';
import { useNavigation } from '@react-navigation/native';

export default function HomeScreen() {
    const navigator = useNavigation();

    const[groceryListClick, setGroceryListClick] = useState(Boolean)

    return (
        <View style={styles.container}>
            <GroceryLists 
              groceryLists={null}
              onGroceryListClick={() => navigator.navigate("GroceryListDetail")} 
            />
            <AddButton onClick={() => navigator.navigate("CreateGroceryList")} />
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