import React from 'react';
import GroceryLists from './components/GroceryLists';
import { View, StyleSheet } from 'react-native';
import AddButton from './components/AddButton';
import { useNavigation } from '@react-navigation/native';

export default function HomeScreen(props) {
    const navigator = useNavigation();

    return (
        <View style={styles.container}>
            <GroceryLists groceryLists={null} />
            <AddButton onClick={() => navigator.navigate("CreateGroceryListScreen")} />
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