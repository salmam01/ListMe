import { createStackNavigator } from '@react-navigation/stack';
import React from 'react';
import MainItemsScreen from '../../screens/items/MainItemsScreen';
import Background from '../../screens/components/Background';

const Stack = createStackNavigator<ItemStack>();

export type ItemStack = {
    MainItemsScreen: undefined;
    //CreateItemScreen: undefined;
}

export default function ItemStackNavigator() {
    return (
        <Background>
            <Stack.Navigator id='2' screenOptions={{ 
                headerShown: true,
                cardStyle: { backgroundColor: 'transparent' }
            }}>
                <Stack.Screen 
                    name='MainItemsScreen'
                    component={MainItemsScreen}
                />
            </Stack.Navigator>
        </Background>
    );
}