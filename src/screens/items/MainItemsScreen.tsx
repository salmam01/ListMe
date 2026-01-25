import { StyleSheet, View } from "react-native";
import ItemsOverview from "../components/items/ItemsOverview";
import { useNavigation } from "@react-navigation/native";
import { useItemContext } from "../../contexts/ItemContext";
import { ItemStackNav } from "../../navigation/stack/ItemStackNavigator";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback } from "react";
import ActionButton from "../components/buttons/ActionButton";
import { SearchBar } from "react-native-screens";

export default function MainItemsScreen() {
  const navigator = useNavigation<ItemStackNav<"MainItemsScreen">>();
  const { items, isLoading, refreshItems, setSelectedItem } = useItemContext();

  useFocusEffect(
    useCallback(() => {
      refreshItems();
    }, []),
  );

  return (
    <View style={styles.container}>

      <SearchBar
        placeholder="Search Items..."
        onChangeText={(text) => {
          // Implement search functionality here
        }}
      />
      <ItemsOverview
        isLoading={isLoading}
        items={items}
        onItemClicked={(item) => {
          setSelectedItem(item);
          navigator.navigate("ItemDetailScreen");
        }}
      />
      <ActionButton 
      style={styles.actionButton}
        action="add"
        onClick={() => navigator.navigate("CreateItemScreen")} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 10,
  },
    actionButton: {
      width: 64,
      height: 64,
      borderRadius: 32,
      backgroundColor: '#FE9F4D',
      justifyContent: 'center',
      alignItems: 'center'
  }
});
