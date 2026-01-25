import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert,
  ActivityIndicator,
  ScrollView,
} from "react-native";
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

  const handleCreateItem = async () => {
    setIsError(false);

    if (!itemName.trim()) {
      console.log("Empty item name.");
      Alert.alert("Error", "Please enter a name for the item");
      return;
    }

    setIsLoading(true);
    try {
      const newItem = await createCustomItem(itemName.trim(), imagePath || "");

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

  const showImageOptions = () => {
    setIsError(false);
    try {
      Alert.alert("Add Photo", "Where do you want to take the photo from?", [
        {
          text: "Camera",
          onPress: handleTakePhoto,
        },
        {
          text: "Gallery",
          onPress: handlePickFromGallery,
        },
        {
          text: "Cancel",
          style: "cancel",
        },
      ]);

    } catch (error) {
      console.error("An error occurred while selecting image source: ", error)
      setErrorMessage("An error occurred.");
      setIsError(true);
    }
  };

  return (
    <ScrollView style={styles.container}>
      {isError && <ErrorBanner message={errorMessage}/>}
      <View style={styles.content}>
        <Text style={styles.headtext}>Create new Item</Text>

        {/* Input Name */}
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

        {/* select Image */}
        <View>
          <Text style={styles.label}>Picture (optional)</Text>

          {imagePath ? (
            <View style={styles.imagePreviewContainer}>
              <Image
                source={{ uri: imagePath }}
                style={styles.imagePreview}
                resizeMode="cover"
              />
              <TouchableOpacity
                style={styles.removeButton}
                onPress={handleRemovePhoto}
                disabled={isLoading}
              >
                <Text style={styles.removeButtonText}>✕</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.changePhotoButton}
                onPress={showImageOptions}
                disabled={isLoading}
              >
                <Text style={styles.changePhotoText}>Change Picture</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.addPhotoButton}
              onPress={showImageOptions}
              disabled={isLoading}
            >
              <Text style={styles.addPhotoIcon}>📷</Text>
              <Text style={styles.addPhotoText}>Add Picture</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Buttons in the end */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[styles.Button]}
            onPress={() => navigation.goBack()}
            disabled={isLoading}
          >
            <Text>Cancel</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.Button,
              ,
              (!itemName.trim() || isLoading) && styles.buttonDisabled,
            ]}
            onPress={handleCreateItem}
            disabled={!itemName.trim() || isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text>Create</Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  Button: {
    flex: 1,
    marginTop: 20,
    backgroundColor: "#FE9F4D",
    borderWidth: 2,
    borderRadius: 15,
    borderColor: "#f8d4afa6",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 12,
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
    marginBottom: 30,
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
  addPhotoButton: {
    backgroundColor: "#ffffff",
    borderWidth: 2,
    borderColor: "#FE9F4D",
    borderStyle: "dashed",
    borderRadius: 8,
    padding: 30,
    alignItems: "center",
    justifyContent: "center",
  },
  addPhotoIcon: {
    fontSize: 50,
    marginBottom: 8,
  },
  addPhotoText: {
    color: "#FE9F4D",
    fontSize: 16,
    fontWeight: "600",
  },
  imagePreviewContainer: {
    alignItems: "center",
  },
  imagePreview: {
    width: "100%",
    height: 250,
    borderRadius: 8,
    backgroundColor: "#ffffff",
  },
  removeButton: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  removeButtonText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
  },
  changePhotoButton: {
    marginTop: 12,
    padding: 10,
  },
  changePhotoText: {
    color: "#FE9F4D",
    fontSize: 14,
    fontWeight: "600",
  },
  buttonContainer: {
    flexDirection: "row",
    gap: 12,
  },
  buttonDisabled: {
    backgroundColor: "#ffffff",
    opacity: 0.7,
  },
});
