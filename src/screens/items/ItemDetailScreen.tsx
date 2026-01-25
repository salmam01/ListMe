import React, { useState } from "react";
import { View, Text, StyleSheet, Image, Alert, Pressable } from "react-native";
import { useItemContext } from "../../states/contexts/ItemContext";
import { useNavigation } from "@react-navigation/native";
import { ItemStackNav } from "../../navigation/stack/ItemStackNavigator";
import ChangeNameModal from "../components/modals/ChangeNameModal";
import ErrorBanner from "../components/banners/ErrorBanner";

export default function ItemDetailScreen() {
  const navigation = useNavigation<ItemStackNav<"ItemDetailScreen">>();

  const [newName, setNewName] = useState("");
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const {
    selectedItem,
    deleteItemById,
    editItemName,
    errorMessage,
    setIsError,
    setErrorMessage,
    isError,
  } = useItemContext();

  if (!selectedItem) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>No item selected</Text>
      </View>
    );
  }

  const confirmDelete = () => {
    setIsError(false);

    Alert.alert("Delete Item", "Are you sure you want to delete this item?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            await deleteItemById(selectedItem.id);
            navigation.goBack();

          } catch (err) {
            console.error("Failed to delete item:", err);
            setErrorMessage("An error occurred.");
            setIsError(true);
          }
        },
      },
    ]);
  };

  const saveNewName = async () => {
    setIsError(false);

    const newNameTrimmed = newName.trim();

    if (!newNameTrimmed || newNameTrimmed === selectedItem.name) {
      setIsModalVisible(false);
      setNewName(selectedItem.name);
      return;
    }

  try {
    await editItemName(selectedItem.id, newNameTrimmed);
    setIsModalVisible(false);

  } catch (err) {
    console.error("Failed to update item name:", err);
    setErrorMessage("Could not update item name.");
    setIsError(true);
  }
};

  const openModal = () => {
    setNewName(selectedItem.name);
    setIsModalVisible(true);
  };

  const closeModal = () => {
    setNewName(selectedItem.name);
    setIsModalVisible(false);
  };

  return (
    <View style={styles.container}>
      {isError && 
        <ErrorBanner message={errorMessage}
      />
      }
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
      <View style={styles.actionsContainer}>
        <View style={styles.imageContainer}>
          <Image
            source={
              selectedItem.imagePath
                ? { uri: selectedItem.imagePath }
                : require("../../assets/Placeholder.png")
            }
            style={styles.image}
            resizeMode="contain"
          />
        </View>

        {selectedItem.selfCreated !== undefined && (
          <Text style={styles.meta}>
            Source:{" "}
            {selectedItem.selfCreated ? "✍️ Created by me" : "🌐 Online source"}
          </Text>
        )}

        <View style={styles.actionRow}>
          <Pressable style={styles.Button} onPress={openModal}>
            <Text>Change Name</Text>
          </Pressable>

          <ChangeNameModal
            newName={newName}
            setNewName={setNewName}
            saveNewName={saveNewName}
            closeModal={closeModal}
            isModalVisible={isModalVisible}
          />

          <Pressable
            style={styles.Button}
            onPress={() =>
              navigation.navigate("EditItemImageScreen", {
                itemId: selectedItem.id,
              })
            }
          >
            <Text>Edit Picture</Text>
          </Pressable>
        </View>

        <Pressable style={styles.deleteButton} onPress={confirmDelete}>
          <Text>Delete Item</Text>
        </Pressable>
      </View>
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
    width: 300,
    height: 300,
    borderRadius: 2,
  },
  imageContainer: {
    backgroundColor: "#e1e1e1",
    borderRadius: 14,
    padding: 8,
    marginVertical: 16,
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
    paddingBottom: 10,
    color: "#575757",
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
    flex: 1,
    height: 50,
    marginTop:5,
    backgroundColor: "#FE9F4D",
    borderWidth: 2,
    borderRadius: 15,
    borderColor: "#f8d4afa6",
    justifyContent: "center",
    alignItems: "center",
    padding: 10,
    paddingHorizontal: 25,
  },
  deleteButton: {
    height: 50,
    marginTop: 12,
    backgroundColor: "#E6E3FA",
    borderWidth: 2,
    borderRadius: 15,
    borderColor: "#f8d4afa6",
    justifyContent: "center",
    alignItems: "center",
    padding: 10,
    paddingHorizontal: 25,
  },

  actionsContainer: {
    width: "100%",
    alignItems: "center",
  },

  actionRow: {
    flexDirection: "row",
    gap: 12,
    width: "90%",
  },
  showMore: {
    color: "#69c5fb",
    fontSize: 14,
    marginBottom: 0,
  },
});
