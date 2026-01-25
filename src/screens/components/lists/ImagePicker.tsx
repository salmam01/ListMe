import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from "react-native";
import { ImageService } from "../../../services/images/ImageService";

type Props = {
  imagePath: string | null;
  onChangeImage: (path: string | null) => void;
  disabled?: boolean;
  onError?: (message: string) => void;
};

export default function ImagePickerField({
  imagePath,
  onChangeImage,
  disabled = false,
  onError,
}: Props) {
  const handleTakePhoto = async () => {
    try {
      const path = await ImageService.takePhoto();
      if (path) onChangeImage(path);
    } catch (e) {
      onError?.("Camera could not be opened");
    }
  };

  const handlePickFromGallery = async () => {
    try {
      const path = await ImageService.pickImageFromGallery();
      if (path) onChangeImage(path);
    } catch (e) {
      onError?.("Gallery could not be opened");
    }
  };

  const showOptions = () => {
    Alert.alert("Add Photo", "Choose source", [
      { text: "Camera", onPress: handleTakePhoto },
      { text: "Gallery", onPress: handlePickFromGallery },
      { text: "Cancel", style: "cancel" },
    ]);
  };

  if (imagePath) {
    return (
      <View style={styles.previewContainer}>
        <Image source={{ uri: imagePath }} style={styles.image} />

        <TouchableOpacity
          style={styles.remove}
          onPress={() => onChangeImage(null)}
          disabled={disabled}
        >
          <Text style={styles.removeText}>✕</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={showOptions} disabled={disabled}>
          <Text style={styles.changeText}>Change Picture</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <TouchableOpacity
      style={styles.add}
      onPress={showOptions}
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
  icon: { fontSize: 50 },
  addText: { color: "#FE9F4D", fontWeight: "600" },
  previewContainer: { alignItems: "center" },
  image: { width: "100%", height: 250, borderRadius: 8 },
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
  removeText: { color: "#fff", fontWeight: "bold" },
  changeText: {
    marginTop: 12,
    color: "#FE9F4D",
    fontWeight: "600",
  },
});
