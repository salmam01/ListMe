import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Alert,
  ScrollView,
} from "react-native";
import { useItemContext } from "../../states/contexts/ItemContext";
import ErrorBanner from "../components/banners/ErrorBanner";
import ImagePickerField from "../components/lists/ImagePicker";
import ConfirmCancelButtons from "../components/buttons/ConfirmCancelButtons";
import { ImageService } from "../../services/images/ImageService";
import { createCustomItem } from "../../database/repositories/ItemRepository";
import { useItemContext } from "../../states/contexts/ItemContext";
import ErrorBanner from "../components/banners/ErrorBanner";

export default function CreateItemScreen({ navigation }: any) {
  const [itemName, setItemName] = useState("");
  const [imagePath, setImagePath] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const {
    isError,
    setIsError,
    errorMessage,
    setErrorMessage,
  } = useItemContext();

  const handleTakePhoto = async () => {
    setIsError(false);
    try {
      const path = await ImageService.takePhoto();
      if (path) {
        setImagePath(path);
      }

    } catch (error) {
      Alert.alert("Error", "Camera could not be opened");
      console.error("An error occurred while taking a photo: ", error);
      setErrorMessage("An error occurred.");
      setIsError(true);
    }
  };

  const handlePickFromGallery = async () => {
    setIsError(false);
    try {
      const path = await ImageService.pickImageFromGallery();
      if (path) {
        setImagePath(path);
      }

    } catch (error) {
      Alert.alert("Error", "Gallery could not be opened");
      console.error("An error occurred while picking an image from the gallery: ", error);
      setErrorMessage("An error occurred.");
      setIsError(true);
    }
  };

  const handleRemovePhoto = () => {
    setImagePath(null);
  };
  const { isError, setIsError, errorMessage, setErrorMessage } =
    useItemContext();

  const handleCreateItem = async () => {
    setIsError(false);


    if (!itemName.trim()) {
      console.log("Empty item name.");
      Alert.alert("Error", "Please enter a name for the item");
      return;
    }

    setIsLoading(true);
    try {
      await createCustomItem(itemName.trim(), imagePath || "");

      Alert.alert("Success", "Item was created", [
        {
          text: "OK",
          onPress: () => navigation.goBack(),
        },
      ]);

    } catch (error) {
      Alert.alert("Error", "Item could not be created");
      console.error("An error occured while creating a new item: ", error);
      setErrorMessage("An error occurred.");
      setIsError(true);

    } finally {
      setIsLoading(false);
    }
  };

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
    Alert.alert("Add Picture", "Choose source", [
      { text: "Camera", onPress: handleTakePhoto },
      { text: "Gallery", onPress: handlePickFromGallery },
      { text: "Cancel", style: "cancel" },
    ]);
  };

  return (
    <ScrollView style={styles.container}>
      {isError && <ErrorBanner message={errorMessage}/>}
      <View style={styles.content}>
        <Text style={styles.headtext}>Create new Item</Text>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Name (required)</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter Item Name"
            value={itemName}
            onChangeText={setItemName}
            editable={!isLoading}
          />
        </View>

        <View>
          <Text style={styles.label}>Picture (optional)</Text>
          <ImagePickerField
            imagePath={imagePath}
            disabled={isLoading}
            onRemove={() => setImagePath(null)}
            onChangeRequest={showImageOptions}
          />
        </View>

        <ConfirmCancelButtons
          confirmLabel="Create"
          onCancel={() => navigation.goBack()}
          onConfirm={handleCreateItem}
          disabled={!itemName.trim() || isLoading}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  headtext: {
    fontSize: 30,
    fontWeight: "600",
    margin: 5,
    color: "#FE9F4D",
    textAlign: "center",
    marginBottom: 10,
  },
  inputContainer: {
    marginBottom: 25,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
    color: "#FE9F4D",
  },
  input: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
});
