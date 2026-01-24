import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  Alert,
  Pressable,
} from "react-native";
import { useItemContext } from "../../contexts/ItemContext";
import { useNavigation } from "@react-navigation/native";
import ChangeNameModal from "../components/ChangeNameModal";

export default function ItemDetailScreen() {
  const navigation = useNavigation();

  const [newName, setNewName] = useState('');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const { 
    selectedItem,
    deleteItemById, 
    updateItemName 
  } = useItemContext();


  if (!selectedItem) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>No item selected</Text>
      </View>
    );
  }

  const confirmDelete = () => {
    Alert.alert("Delete Item", "Are you sure you want to delete this item?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          await deleteItemById(selectedItem.id);
          navigation.goBack();
        },
      },
    ]);
  };

  const saveNewName = async () => {
    const newNameTrimmed = newName.trim();

    if (!newNameTrimmed || newNameTrimmed === selectedItem.name) {
      setIsModalVisible(false);
      setNewName(selectedItem.name);
      return;
    }

    try {
      await updateItemName(selectedItem.id, newName);
      setIsModalVisible(false);
    } catch (err) {
      console.error("Failed to update item name:", err);
      Alert.alert("Error", "Could not update item name.");
    }
  };

  const openModal = () => {
    setNewName(selectedItem.name);
    setIsModalVisible(true);
  };

  const closeModal = () => {
    setNewName(selectedItem.name);
    setIsModalVisible(false);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.text}>{selectedItem.name}</Text>

      <Image
        source={
          selectedItem.imagePath
            ? { uri: selectedItem.imagePath }
            : require("../../assets/Placeholder.png")
            

        }
        style={styles.image}
        resizeMode="cover"
      />


      {selectedItem.selfCreated !== undefined && (
        <Text style={styles.meta}>
          Source: {selectedItem.selfCreated ? "Self Created Item" : "API"}
        </Text>
      )}

      <Pressable
        style={styles.Button}
        onPress={openModal}
      >
        <Text>Change Name</Text>
      </Pressable>

      <ChangeNameModal 
        newName={newName}
        setNewName={setNewName}
        saveNewName={saveNewName}
        closeModal={closeModal}
        isModalVisible={isModalVisible}
      />

      <Pressable style={styles.Button} onPress={confirmDelete}>
        <Text>Delete Item</Text>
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
  text: {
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
    color: "#f00",
  },
  Button: {
    marginTop: 20,
    backgroundColor: "#FE9F4D",
    borderWidth: 2,
    borderRadius: 15,
    borderColor: "#f8d4afa6",
    justifyContent: "center",
    alignItems: "center",
    padding: 10,
    paddingHorizontal: 25,
    width: "60%",
  }
});
