import React, { useState } from 'react';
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
} from 'react-native';
import { ImageService } from '../../services/images/ImageService';
import { createCustomItem } from '../../database/repositories/ItemRepository';

export default function CreateItemScreen({ navigation }: any) {
  const [itemName, setItemName] = useState('');
  const [imagePath, setImagePath] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleTakePhoto = async () => {
    try {
      const path = await ImageService.takePhoto();
      if (path) {
        setImagePath(path);
      }
    } catch (error) {
      Alert.alert('Error', 'Camera could not be opened');
      console.error(error);
    }
  };

  const handlePickFromGallery = async () => {
    try {
      const path = await ImageService.pickImageFromGallery();
      if (path) {
        setImagePath(path);
      }
    } catch (error) {
      Alert.alert('Error', 'Gallery could not be opened');
      console.error(error);
    }
  };

  const handleRemovePhoto = () => {
    setImagePath(null);
  };

  const handleCreateItem = async () => {
    if (!itemName.trim()) {
      Alert.alert('Error', 'Please enter a name for the item');
      return;
    }

    setIsLoading(true);
    try {
      const newItem = await createCustomItem(
        itemName.trim(),
        imagePath || ''
      );

      Alert.alert('Success', 'Item was created', [
        {
          text: 'OK',
          onPress: () => navigation.goBack(),
        },
      ]);
    } catch (error) {
      Alert.alert('Error', 'Item could not be created');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const showImageOptions = () => {
    Alert.alert(
      'Add Photo',
      'Where do you want to take the photo from?',
      [
        {
          text: 'Camera',
          onPress: handleTakePhoto,
        },
        {
          text: 'Gallery',
          onPress: handlePickFromGallery,
        },
        {
          text: 'Cancel',
          style: 'cancel',
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Neues Item erstellen</Text>

        {/* Name Input */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Name *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter Item Name"
            value={itemName}
            onChangeText={setItemName}
            editable={!isLoading}
          />
        </View>

        {/* Image Section */}
        <View style={styles.photoContainer}>
          <Text style={styles.label}>Foto (optional)</Text>
          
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
                <Text style={styles.changePhotoText}>Foto ändern</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.addPhotoButton}
              onPress={showImageOptions}
              disabled={isLoading}
            >
              <Text style={styles.addPhotoIcon}>📷</Text>
              <Text style={styles.addPhotoText}>Foto hinzufügen</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* action button */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[styles.button, styles.cancelButton]}
            onPress={() => navigation.goBack()}
            disabled={isLoading}
          >
            <Text style={styles.cancelButtonText}>Abbrechen</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.button,
              styles.createButton,
              (!itemName.trim() || isLoading) && styles.buttonDisabled,
            ]}
            onPress={handleCreateItem}
            disabled={!itemName.trim() || isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.createButtonText}>Erstellen</Text>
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
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333',
  },
  inputContainer: {
    marginBottom: 25,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  photoContainer: {
    marginBottom: 30,
  },
  addPhotoButton: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#007AFF',
    borderStyle: 'dashed',
    borderRadius: 8,
    padding: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addPhotoIcon: {
    fontSize: 40,
    marginBottom: 8,
  },
  addPhotoText: {
    color: '#007AFF',
    fontSize: 16,
    fontWeight: '600',
  },
  imagePreviewContainer: {
    alignItems: 'center',
  },
  imagePreview: {
    width: '100%',
    height: 250,
    borderRadius: 8,
    backgroundColor: '#f0f0f0',
  },
  removeButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  changePhotoButton: {
    marginTop: 12,
    padding: 10,
  },
  changePhotoText: {
    color: '#007AFF',
    fontSize: 14,
    fontWeight: '600',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 20,
  },
  button: {
    flex: 1,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButton: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  cancelButtonText: {
    color: '#333',
    fontSize: 16,
    fontWeight: '600',
  },
  createButton: {
    backgroundColor: '#007AFF',
  },
  createButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  buttonDisabled: {
    backgroundColor: '#ccc',
    opacity: 0.6,
  },
});