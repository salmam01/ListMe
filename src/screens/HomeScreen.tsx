import React from 'react';
import GroceryLists from './components/GroceryLists';
import Header from './components/Header';
import { View } from 'react-native';

export default function HomeScreen(props) {
    return (
        <View>
            <Header title='ListMe' icon={require('../assets/app-icon-lined.png')}/>
            <GroceryLists groceryLists={null}/>
        </View>
    );
}