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
import ImagePickerField from "../components/lists/ImagePicker";

export default function CreateItemScreen({ navigation }: any) {
  const [itemName, setItemName] = useState("");
  const [imagePath, setImagePath] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const { isError, setIsError, errorMessage, setErrorMessage } =
    useItemContext();

  const handleCreateItem = async () => {
    setIsError(false);
    if (!itemName.trim()) {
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
      console.error(error);
      setErrorMessage("An error occurred.");
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      {isError && <ErrorBanner message={errorMessage} />}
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
            onChangeImage={setImagePath}
            disabled={isLoading}
            onError={(msg) => {
              setErrorMessage(msg);
              setIsError(true);
            }}
          />
        </View>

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
  buttonContainer: {
    flexDirection: "row",
    gap: 12,
  },
  buttonDisabled: {
    backgroundColor: "#ffffff",
    opacity: 0.7,
  },
});
