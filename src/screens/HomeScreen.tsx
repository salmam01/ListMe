import React from 'react';
import GroceryList from './components/GroceryLists';
import Header from './components/Header';
import { View } from 'react-native';

export default function HomeScreen(props) {
    return (
        <View>
            <Header title='ListMe' icon={require('../assets/favicon.png')}/>
            <GroceryList/>
        </View>
    );
}