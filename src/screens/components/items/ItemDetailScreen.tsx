import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  Alert,
  Pressable,
  Modal,
  TextInput,
} from "react-native";
import { useItemContext } from "../../../contexts/ItemContext";
import { useNavigation } from "@react-navigation/native";

export default function ItemDetailScreen() {
  const navigation = useNavigation();
  const { selectedItem, deleteItemById, updateItemName } = useItemContext();

  const [editName, setEditName] = useState(selectedItem?.name ?? "");
  const [modalVisible, setModalVisible] = useState(false);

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

  const saveName = async () => {
    const newName = editName.trim();

    if (!newName || newName === selectedItem.name) {
      setModalVisible(false);
      setEditName(selectedItem.name);
      return;
    }

    await updateItemName(selectedItem.id, newName);
    setModalVisible(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>{selectedItem.name}</Text>

      <Image
        source={
          selectedItem.image
            ? { uri: selectedItem.image }
            : require("../../../assets/app-icon.png")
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
        onPress={() => {
          setEditName(selectedItem.name);
          setModalVisible(true);
        }}
      >
        <Text>Change Name</Text>
      </Pressable>

      <Pressable style={styles.Button} onPress={confirmDelete}>
        <Text>Delete Item</Text>
      </Pressable>

      <Modal visible={modalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Neuen Namen setzen</Text>

            <TextInput
              value={editName}
              onChangeText={setEditName}
              autoFocus
              style={styles.modalInput}
            />

            <View style={styles.modalActions}>
              <Pressable onPress={() => setModalVisible(false)}>
                <Text>Abbrechen</Text>
              </Pressable>

              <Pressable onPress={saveName}>
                <Text style={styles.saveText}>Speichern</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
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
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    width: "85%",
    backgroundColor: "white",
    borderRadius: 16,
    padding: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
    textAlign: "center",
  },
  modalInput: {
    borderBottomWidth: 1,
    borderColor: "#ccc",
    fontSize: 18,
    marginBottom: 20,
  },
  modalActions: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  saveText: {
    color: "#FE9F4D",
    fontWeight: "600",
  },
});
