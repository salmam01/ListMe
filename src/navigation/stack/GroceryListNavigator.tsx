import { createStackNavigator, StackNavigationProp } from '@react-navigation/stack';
import React from 'react';
import ListDetailScreen from '../../screens/groceryLists/ListDetailScreen';
import MainListsScreen from '../../screens/groceryLists/MainListsScreen';
import NewListScreen from '../../screens/groceryLists/NewListScreen';
import AddItemsToListScreen from '../../screens/groceryLists/AddItemsToListScreen';
import Background from '../../screens/components/Background';
import { GroceryListProvider } from '../../screens/components/providers/GroceryListsProvider';

const Stack = createStackNavigator<GroceryListStack>();

export type GroceryListStack = {
    MainListsScreen: undefined;
    ListDetailScreen: undefined;
    AddItemsToListScreen: undefined;
    NewListScreen: undefined;
};

export type GroceryListNav<T extends keyof GroceryListStack> =
  StackNavigationProp<GroceryListStack, T>;

//  TODO: change from strings to typed code
export default function GroceryListNavigator() {
    return (
        <GroceryListProvider>
            <Background>
                <Stack.Navigator id='1' screenOptions={{ 
                    headerShown: true,
                    cardStyle: { backgroundColor: 'transparent' }
                }}>
                    <Stack.Screen 
                        name='MainListsScreen' 
                        component={MainListsScreen} 
                    />
                    <Stack.Screen 
                        name='ListDetailScreen' 
                        component={ListDetailScreen} 
                    />
                    <Stack.Screen 
                        name='NewListScreen' 
                        component={NewListScreen} 
                    />
                    <Stack.Screen 
                        name='AddItemsToListScreen' 
                        component={AddItemsToListScreen} 
                    />
                </Stack.Navigator>
            </Background>
        </GroceryListProvider>
    );
}