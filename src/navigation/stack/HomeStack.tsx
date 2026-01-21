import { createStackNavigator } from '@react-navigation/stack';
import React from 'react';
import ListDetailScreen from '../../screens/groceryLists/ListDetailScreen';
import HomeScreen from '../../screens/HomeScreen';
import NewListScreen from '../../screens/groceryLists/NewListScreen';
import AddItemsScreen from '../../screens/groceryLists/AddItemsScreen';
import Background from '../../screens/components/Background';

const Stack = createStackNavigator();

//  TODO: change from strings to typed code
export default function HomeStack() {
    return (
        <Background>
        <Stack.Navigator id="" screenOptions={{ 
            headerShown: true,
            cardStyle: { backgroundColor: 'transparent' }
            }}>
            <Stack.Screen name="ListMe" component={HomeScreen} />
            <Stack.Screen name="ListDetailScreen" component={ListDetailScreen} />
            <Stack.Screen name="NewListScreen" component={NewListScreen} />
            <Stack.Screen name="AddItemsScreen" component={AddItemsScreen} />
        </Stack.Navigator>
        </Background>
    );
}