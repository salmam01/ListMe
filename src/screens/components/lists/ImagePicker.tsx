import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
interface Props {
  imagePath: string | null;
  disabled?: boolean;
  onRemove: () => void;
  onChangeRequest: () => void;
}

export default function ImagePickerField({
  imagePath,
  disabled = false,
  onRemove,
  onChangeRequest,
}: Props) {
  if (imagePath) {
    return (
      <View style={styles.previewContainer}>
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: imagePath }}
            style={styles.image}
            resizeMode="contain"
          />

          <TouchableOpacity
            style={styles.remove}
            onPress={onRemove}
            disabled={disabled}
          >
            <Text style={styles.removeText}>✕</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity onPress={onChangeRequest} disabled={disabled}>
          <Text style={styles.changeText}>Change Picture</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <TouchableOpacity
      style={styles.add}
      onPress={onChangeRequest}
      disabled={disabled}
    >
      <Text style={styles.icon}>📷</Text>
      <Text style={styles.addText}>Add Picture</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  add: {
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: "#FE9F4D",
    padding: 30,
    alignItems: "center",
    borderRadius: 8,
  },
  icon: {
    fontSize: 50,
  },
  addText: {
    color: "#FE9F4D",
    fontWeight: "600",
  },
  previewContainer: {
    alignItems: "center",
  },
  image: {
    width: 350,
    height: 350,
    borderRadius: 8,
  },
  remove: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "rgba(0,0,0,0.6)",
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  removeText: {
    color: "#fff",
    fontWeight: "bold",
  },
  changeText: {
    marginTop: 12,
    color: "#FE9F4D",
    fontWeight: "600",
  },
  imageContainer: {
    backgroundColor: "#e1e1e1",
    borderRadius: 14,
    padding: 8,
    //marginVertical: 16,
  },
});
