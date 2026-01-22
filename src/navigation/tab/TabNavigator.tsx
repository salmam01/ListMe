import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import GroceryListNavigator from '../stack/GroceryListNavigator';
import ItemStackNavigator from '../stack/ItemStackNavigator';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
    return(
        <Tab.Navigator 
            id="" 
            screenOptions={{ 
            headerShown: false             
        }}>
            <Tab.Screen name="ListMe" component={GroceryListNavigator}/>
            <Tab.Screen name="Items" component={ItemStackNavigator}/>
        </Tab.Navigator>
    );
}