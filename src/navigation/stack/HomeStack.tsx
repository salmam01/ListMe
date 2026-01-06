import { createStackNavigator } from '@react-navigation/stack';
import React from 'react';
import GroceryListDetailScreen from '../../screens/GroceryListDetailScreen';
import HomeScreen from '../../screens/HomeScreen';
import CreateGroceryListScreen from '../../screens/CreateGroceryListScreen';

const Stack = createStackNavigator();

//  TODO: change from strings to typed code
export default function HomeStack() {
    return (
        <Stack.Navigator id="" screenOptions={{ headerShown: true }}>
            <Stack.Screen name="ListMe" component={HomeScreen} />
            <Stack.Screen name="GroceryListDetail" component={GroceryListDetailScreen} />
            <Stack.Screen name="CreateGroceryList" component={CreateGroceryListScreen} />
        </Stack.Navigator>
    );
}