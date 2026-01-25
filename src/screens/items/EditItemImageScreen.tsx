import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import { useItemContext } from "../../states/contexts/ItemContext";
import ImagePickerField from "../components/lists/ImagePicker";
import ErrorBanner from "../components/banners/ErrorBanner";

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
        <Text style={styles.text}>ItemName: {selectedItem.name}</Text>
      {isError && <ErrorBanner message={errorMessage} />}

      <Text style={styles.title}>Edit Picture</Text>

      <ImagePickerField
        imagePath={imagePath}
        onChangeImage={setImagePath}
        disabled={isSaving}
        onError={(msg) => {
          setErrorMessage(msg);
          setIsError(true);
        }}
      />

      <View style={styles.buttons}>
        <Pressable style={styles.cancel} onPress={() => navigation.goBack()}>
          <Text>Cancel</Text>
        </Pressable>

        <Pressable
          style={styles.save}
          onPress={handleSave}
          disabled={isSaving}
        >
          <Text>Save</Text>
        </Pressable>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,    
    padding: 16,
    

    },
  title: {
    fontSize: 24,   
    fontWeight: "bold",
    marginBottom: 16,
    },
    buttons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 24,
    },
    cancel: {

    padding: 12,
    backgroundColor: "#ccc",
    borderRadius: 8,
    },
    save: {
    padding: 12,
    backgroundColor: "#FE9F4D",
    borderRadius: 8,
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
  },  text: {
    fontSize: 30,
    fontWeight: "600",
    margin: 5,
    color: "#FE9F4D",
    textAlign: "center",
  },
});