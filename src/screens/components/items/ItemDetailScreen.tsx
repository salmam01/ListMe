import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  Alert,
  TextInput,
  Pressable,
} from "react-native";
import { useItemContext } from "../../../contexts/ItemContext";
import { useNavigation } from "@react-navigation/native";

export default function ItemDetailScreen() {
  const navigation = useNavigation();
  const { selectedItem, deleteItemById, updateItemName } = useItemContext();

  const [editName, setEditName] = useState(selectedItem?.name ?? "");

  if (!selectedItem) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>No item selected</Text>
      </View>
    );
  }

  const confirmDelete = () => {
    Alert.alert("Item löschen", "Möchtest du dieses Item wirklich löschen?", [
      { text: "Abbrechen", style: "cancel" },
      {
        text: "Löschen",
        style: "destructive",
        onPress: async () => {
          await deleteItemById(selectedItem.id);
          navigation.goBack();
        },
      },
    ]);
  };

const saveName = async () => {
  const newName = editName.trim();

  if (!newName) return;
  if (newName === selectedItem.name) return;

  await updateItemName(selectedItem.id, newName);
};

  return (
    <View style={styles.container}>
      <Text style={styles.name}>{editName}</Text>


      {selectedItem.image && (
        <Image
          source={{ uri: selectedItem.image }}
          style={styles.image}
          resizeMode="cover"
        />
      )}

      <TextInput
        value={editName}
        onChangeText={setEditName}
        onBlur={saveName}
        style={styles.input}
      />

      {selectedItem.selfCreated !== undefined && (
        <Text style={styles.meta}>
          Quelle: {selectedItem.selfCreated ? "Own Item" : "API"}
        </Text>
      )}

      <Pressable style={styles.deleteButton} onPress={confirmDelete}>
        <Text style={styles.deleteText}>Item löschen</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: "center",
  },
  image: {
    width: 220,
    height: 220,
    borderRadius: 12,
    marginBottom: 20,
  },
  name: {
    fontSize: 30,
    fontWeight: "600",
    margin: 5,
    color: "#FE9F4D",
    textAlign: "center",
  },
  meta: {
    fontSize: 14,
    color: "#666",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  errorText: {
    fontSize: 16,
    color: "#999",
  },
  input: {
    fontSize: 22,
    fontWeight: "600",
    borderBottomWidth: 1,
    borderColor: "#ccc",
    marginBottom: 10,
    textAlign: "center",
    width: "100%",
  },
  deleteButton: {
    marginTop: 30,
    paddingVertical: 12,
    paddingHorizontal: 20,
    backgroundColor: "#ff4d4d",
    borderRadius: 8,
  },
  deleteText: {
    color: "white",
    fontWeight: "600",
  },
});
