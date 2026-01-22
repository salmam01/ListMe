import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import GroceryListNavigator from "../stack/GroceryListNavigator";
import ItemStackNavigator from "../stack/ItemStackNavigator";
import Ionicons from "react-native-vector-icons/Ionicons";

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      id=""
      screenOptions={({route}) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = "home";

          switch (route.name) {
            case "GroceryList":
              iconName = focused ? "list-circle" : "list-circle-outline";
              break;
            case "Items":
              iconName = focused ? "shapes" : "shapes-outline";
              break;
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="GroceryList" component={GroceryListNavigator} />
      <Tab.Screen name="Items" component={ItemStackNavigator} />
    </Tab.Navigator>
  );
}
