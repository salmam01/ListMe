import React, { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import ItemsOverview from "../components/items/ItemsOverview";
import AddButton from "../components/buttons/ActionButton";
import { useNavigation } from "@react-navigation/native";
import { useItemContext } from "../../contexts/ItemContext";
import { ItemStackNav } from "../../navigation/stack/ItemStackNavigator";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback } from "react";
import ActionButton from "../components/buttons/ActionButton";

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
      <ItemsOverview
        isLoading={isLoading}
        items={items}
        onItemClicked={(item) => {
          setSelectedItem(item);
          navigator.navigate("ItemDetailScreen");
        }}
      />
      <ActionButton 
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
});
