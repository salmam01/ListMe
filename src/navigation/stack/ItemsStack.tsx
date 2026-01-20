import { createStackNavigator } from '@react-navigation/stack';
import React from 'react';
import ItemsScreen from '../../screens/items/ItemsScreen';

const Stack = createStackNavigator();

export default function ItemsStack() {
    return (
        <Stack.Navigator id="" screenOptions={{ headerShown: true }}>
            <Stack.Screen name="Items" component={ItemsScreen} />
        </Stack.Navigator>
    );
}