import { createStackNavigator, StackNavigationProp } from '@react-navigation/stack';
import React from 'react';
import MainItemsScreen from '../../screens/items/MainItemsScreen';
import Background from '../../screens/components/Background';
import CreateItemScreen from '../../screens/items/CreateItemScreen';
import ItemDetailScreen from '../../screens/items/ItemDetailScreen';
import { ItemProvider } from '../../states/contextProviders/ItemsProvider';
import EditItemImageScreen from '../../screens/items/EditItemImageScreen';

const Stack = createStackNavigator<ItemStack>();

export type ItemStack = {
    MainItemsScreen: undefined;
    CreateItemScreen: undefined;
    ItemDetailScreen: undefined;
    EditItemImageScreen: { itemId: number };
};

export type ItemStackNav<T extends keyof ItemStack> =
  StackNavigationProp<ItemStack, T>;

export default function ItemStackNavigator() {
    return (
        <ItemProvider>
            <Background>
                <Stack.Navigator id='2' screenOptions={{ 
                    headerShown: true,
                    cardStyle: { backgroundColor: 'transparent' }
                }}>
                    <Stack.Screen 
                        name='MainItemsScreen'
                        component={MainItemsScreen}
                        options={{
                            title: "Your Items",
                            headerTitleAlign: "center"
                        }}
                    />
                    <Stack.Screen 
                        name='CreateItemScreen'
                        component={CreateItemScreen}
                        options={{
                            title: "Create Item",
                            headerTitleAlign: "center"
                        }}
                    />
                    
                    <Stack.Screen
                        name='ItemDetailScreen'
                        component={ItemDetailScreen}
                        options={{
                            title: "Item Details",
                            headerTitleAlign: "center"
                        }}
                    />

                    <Stack.Screen
                        name='EditItemImageScreen'
                        component={EditItemImageScreen}
                        options={{
                            title: "Edit Image",
                            headerTitleAlign: "center"
                        }}
                    />
                </Stack.Navigator>
            </Background>
        </ItemProvider>
    );
}