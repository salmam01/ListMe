import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeStack from '../stack/HomeStack';
import ItemsStack from '../stack/ItemsStack';

const Tab = createBottomTabNavigator();

export default function Tabs() {
    return(
        <Tab.Navigator 
            id="" 
            screenOptions={{ 
            headerShown: false             
            }}>
            <Tab.Screen name="ListMe" component={HomeStack}/>
            <Tab.Screen name="Items" component={ItemsStack}/>
        </Tab.Navigator>
    );
}