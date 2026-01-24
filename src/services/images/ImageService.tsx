import * as ImagePicker from "expo-image-picker";
import * as FileSystem from "expo-file-system";

export class ImageService {
  // Directory for storing item images
  private static readonly IMAGE_DIR = `${FileSystem.documentDirectory}items/`;

  // initalise of image directory
  static async initializeImageDirectory(): Promise<void> {
    const dirInfo = await FileSystem.getInfoAsync(this.IMAGE_DIR);
    if (!dirInfo.exists) {
      await FileSystem.makeDirectoryAsync(this.IMAGE_DIR, {
        intermediates: true,
      });
    }
  }

  // Camera permission request
  static async requestCameraPermission(): Promise<boolean> {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    return status === "granted";
  }

  // capture photo using camera
  static async takePhoto(): Promise<string | null> {
    const hasPermission = await this.requestCameraPermission();

    if (!hasPermission) {
      throw new Error("Camera permission was not granted");
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (result.canceled) {
      return null;
    }

    // copy image to app directory
    const imagePath = await this.saveImage(result.assets[0].uri);
    return imagePath;
  }

  // Select image from gallery
  static async pickImageFromGallery(): Promise<string | null> {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== "granted") {
      throw new Error("Gallery permission was not granted");
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (result.canceled) {
      return null;
    }

    const imagePath = await this.saveImage(result.assets[0].uri);
    return imagePath;
  }

  // Save image to filesystem
  private static async saveImage(uri: string): Promise<string> {
    await this.initializeImageDirectory();

    const filename = `item_${Date.now()}.jpg`;
    const destination = `${this.IMAGE_DIR}${filename}`;

    await FileSystem.copyAsync({
      from: uri,
      to: destination,
    });

    return destination;
  }

  // Delete image
  static async deleteImage(imagePath: string): Promise<void> {
    try {
      const fileInfo = await FileSystem.getInfoAsync(imagePath);
      if (fileInfo.exists) {
        await FileSystem.deleteAsync(imagePath);
      }
    } catch (error) {
      console.error("Error deleting image:", error);
    }
  }

  // check if image exists
  static async imageExists(imagePath: string): Promise<boolean> {
    try {
      const fileInfo = await FileSystem.getInfoAsync(imagePath);
      return fileInfo.exists;
    } catch {
      return false;
    }
  }

  // Save image from URL
  static async saveImageFromUrl(url: string): Promise<string | null> {
    try {
      await this.initializeImageDirectory();

      const filename = `item_${Date.now()}.jpg`;
      const destination = `${this.IMAGE_DIR}${filename}`;

      const result = await FileSystem.downloadAsync(url, destination);

      return result.uri;

    } catch (err) {
      console.error("Failed to download image", err);
      return null;
    }
  }
}
