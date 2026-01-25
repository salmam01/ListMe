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
                    />
                    <Stack.Screen 
                        name='CreateItemScreen'
                        component={CreateItemScreen}
                    />
                    
                    <Stack.Screen
                        name='ItemDetailScreen'
                        component={ItemDetailScreen}
                    />

                    <Stack.Screen
                        name='EditItemImageScreen'
                        component={EditItemImageScreen}
                    />
                    
                    
                </Stack.Navigator>
            </Background>
        </ItemProvider>
    );
}