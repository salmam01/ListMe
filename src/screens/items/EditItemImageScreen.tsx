import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import { useItemContext } from "../../states/contexts/ItemContext";
import ImagePickerField from "../components/lists/ImagePicker";
import ErrorBanner from "../components/banners/ErrorBanner";
import ConfirmCancelButtons from "../components/buttons/ConfirmCancelButtons";
import { ImageService } from "../../services/images/ImageService";
import { Alert } from "react-native";

export default function EditItemImageScreen() {
  const navigation = useNavigation();
  const route = useRoute<any>();
  const { itemId } = route.params;

  const {
    selectedItem,
    editItemImage,
    isError,
    setIsError,
    errorMessage,
    setErrorMessage,
  } = useItemContext();

  const [imagePath, setImagePath] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (selectedItem?.id === itemId) {
      setImagePath(selectedItem.imagePath ?? null);
    }
  }, [selectedItem, itemId]);

  const handleTakePhoto = async () => {
    try {
      const path = await ImageService.takePhoto();
      if (path) setImagePath(path);
    } catch {
      setErrorMessage("Camera could not be opened");
      setIsError(true);
    }
  };

  const handlePickFromGallery = async () => {
    try {
      const path = await ImageService.pickImageFromGallery();
      if (path) setImagePath(path);
    } catch {
      setErrorMessage("Gallery could not be opened");
      setIsError(true);
    }
  };

  const showImageOptions = () => {
    Alert.alert("Add Photo", "Choose source", [
      { text: "Camera", onPress: handleTakePhoto },
      { text: "Gallery", onPress: handlePickFromGallery },
      { text: "Cancel", style: "cancel" },
    ]);
  };

  const handleSave = async () => {
    try {
      setIsError(false);
      setIsSaving(true);
      await editItemImage(itemId, imagePath);
      navigation.goBack();
    } catch {
      setErrorMessage("Could not save image");
      setIsError(true);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <View style={styles.container}>
      {isError && <ErrorBanner message={errorMessage} />}

      <Text style={styles.labelMiddle}>ItemName:</Text>
      <Text style={styles.text}>{selectedItem.name}</Text>

      {isError && <ErrorBanner message={errorMessage} />}

      <Text style={styles.label}>Edit Picture</Text>

      <ImagePickerField
        imagePath={imagePath}
        disabled={isSaving}
        onRemove={() => setImagePath(null)}
        onChangeRequest={showImageOptions}
      />

      <ConfirmCancelButtons
        confirmLabel="Save"
        onCancel={() => navigation.goBack()}
        onConfirm={handleSave}
        disabled={isSaving}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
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
  text: {
    fontSize: 30,
    fontWeight: "600",
    margin: 5,
    color: "#FE9F4D",
    textAlign: "center",
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginVertical: 10,
    color: "#FE9F4D",
  },
  labelMiddle: {
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
    color: "#FE9F4D",
  },
});
