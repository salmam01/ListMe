import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeStack from "../StackNavigation/HomeStack";
import ItemsStack from "../StackNavigation/ItemsStack";

const Tab = createBottomTabNavigator();

export default function Tabs() {
    return(
        <Tab.Navigator id="">
            <Tab.Screen name="ListMe" component={HomeStack}/>
            <Tab.Screen name="Items" component={ItemsStack}/>
        </Tab.Navigator>
    );
}