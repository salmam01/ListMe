import React from 'react';
import { Modal, Pressable, StyleSheet, Text, TextInput } from 'react-native';
import { View } from 'react-native';

type Props = {
  newName: string;
  setNewName: (value: string) => void;
  saveNewName: () => void;
  closeModal: () => void;
  isModalVisible: boolean;
};

export default function ChangeNameModal( { newName, setNewName, saveNewName, closeModal, isModalVisible }: Props) {
    return (
        <View>
            <Modal visible={isModalVisible} transparent animationType="fade">
                <View style={styles.modalOverlay}>
                    <View style={styles.modalBox}>
                    <Text style={styles.modalTitle}>Choose a new name</Text>

                    <TextInput
                        value={newName}
                        onChangeText={setNewName}
                        autoFocus
                        style={styles.modalInput}
                    />

                    <View style={styles.modalActions}>
                        <Pressable onPress={closeModal}>
                          <Text>Cancel</Text>
                        </Pressable>

                        <Pressable onPress={saveNewName}>
                            <Text style={styles.saveText}>Save</Text>
                        </Pressable>
                    </View>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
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
  }
});