import { createStackNavigator } from '@react-navigation/stack';
import React from 'react';
import MainItemsScreen from '../../screens/items/MainItemsScreen';

const Stack = createStackNavigator();

export default function ItemsStack() {
    return (
        <Stack.Navigator id="" screenOptions={{ headerShown: true }}>
            <Stack.Screen name="Items" component={MainItemsScreen} />
        </Stack.Navigator>
    );
}