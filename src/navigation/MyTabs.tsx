import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "../screens/HomeScreen";
import ItemsScreen from "../screens/ItemsScreen";

const Tab = createBottomTabNavigator();

export default function MyTabs() {
    return(
        <Tab.Navigator id="">
            <Tab.Screen name="Home" component={HomeScreen}/>
            <Tab.Screen name="Items" component={ItemsScreen}/>
        </Tab.Navigator>
    );
}