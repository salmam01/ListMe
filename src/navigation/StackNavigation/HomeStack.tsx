import { createStackNavigator } from "@react-navigation/stack";
import React from "react";
import GroceryListDetailScreen from "../../screens/GroceryListDetailScreen";
import HomeScreen from "../../screens/HomeScreen";

const Stack = createStackNavigator()

export default function HomeStack() {
    return (
        <Stack.Navigator id="" screenOptions={{ headerShown: true }}>
            <Stack.Screen name="Home" component={HomeScreen}/>
            <Stack.Screen name="GroceryListDetail" component={GroceryListDetailScreen}/>
        </Stack.Navigator>
    );
}