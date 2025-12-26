import React from 'react';
import GroceryLists from './components/GroceryLists';
import Header from './components/Header';
import { View } from 'react-native';

export default function HomeScreen(props) {
    return (
        <View>
            <GroceryLists groceryLists={null}/>
        </View>
    );
}