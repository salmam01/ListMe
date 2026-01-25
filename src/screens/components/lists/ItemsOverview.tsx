import React from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Item } from "../../../models/domain/Item";

type Props = {
  isLoading: boolean;
  items: Item[];
  onItemClicked: (item: Item) => void;
};

export default function ItemsOverview({
  isLoading,
  items,
  onItemClicked,
}: Props) {
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size={"large"} color={"#5500dc"} />
      </View>
    );
  }

  if (items.length == 0 || items == undefined) {
    return (
      <View style={styles.container}>
        <Text style={styles.placeholderText}>
          No Items available. Click "+" to create one!
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      data={items}
      renderItem={({ item }) => (
        <Text style={styles.item} onPress={() => onItemClicked(item)}>
          {item.name}
        </Text>
      )}
      contentContainerStyle={{
        paddingBottom: 90,
      }}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  placeholderText: {
    fontSize: 20,
    fontStyle: "italic",
    padding: 20,
    color: "#cfcccc",
    textAlign: "center",
  },
  item: {
    padding: 20,
    marginTop: 20,
    minWidth: 375,
    fontSize: 25,
    textAlign: "center",
    alignSelf: "center",
    backgroundColor: "#FFFFFF",
    fontWeight: "500",
    borderWidth: 2,
    borderColor: "#B0B0B0",
    borderRadius: 50,
  },
});
