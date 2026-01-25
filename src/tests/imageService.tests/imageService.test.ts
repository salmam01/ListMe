import { ImageService } from "../../services/images/ImageService";
import * as ImagePicker from "expo-image-picker";
import * as FileSystem from "expo-file-system";

jest.mock("expo-image-picker");
jest.mock("expo-file-system");

describe("ImageService", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("initializeImageDirectory", () => {
    it("creates directory if it does not exist", async () => {
      (FileSystem.getInfoAsync as jest.Mock).mockResolvedValue({
        exists: false,
      });
      (FileSystem.makeDirectoryAsync as jest.Mock).mockResolvedValue(undefined);

      await ImageService.initializeImageDirectory();

      expect(FileSystem.getInfoAsync).toHaveBeenCalled();
      expect(FileSystem.makeDirectoryAsync).toHaveBeenCalledWith(
        expect.stringContaining("items/"),
        { intermediates: true },
      );
    });

    it("does not create directory if it already exists", async () => {
      (FileSystem.getInfoAsync as jest.Mock).mockResolvedValue({
        exists: true,
      });

      await ImageService.initializeImageDirectory();

      expect(FileSystem.makeDirectoryAsync).not.toHaveBeenCalled();
    });
  });

  describe("requestCameraPermission", () => {
    it("returns true when permission is granted", async () => {
      (
        ImagePicker.requestCameraPermissionsAsync as jest.Mock
      ).mockResolvedValue({
        status: "granted",
      });

      const result = await ImageService.requestCameraPermission();

      expect(result).toBe(true);
    });

    it("returns false when permission is denied", async () => {
      (
        ImagePicker.requestCameraPermissionsAsync as jest.Mock
      ).mockResolvedValue({
        status: "denied",
      });

      const result = await ImageService.requestCameraPermission();

      expect(result).toBe(false);
    });
  });

  describe("takePhoto", () => {
    it("throws error if camera permission is denied", async () => {
      jest
        .spyOn(ImageService, "requestCameraPermission")
        .mockResolvedValue(false);

      await expect(ImageService.takePhoto()).rejects.toThrow(
        "Camera permission was not granted",
      );
    });

    it("returns null if user cancels camera", async () => {
      jest
        .spyOn(ImageService, "requestCameraPermission")
        .mockResolvedValue(true);

      (ImagePicker.launchCameraAsync as jest.Mock).mockResolvedValue({
        canceled: true,
      });

      const result = await ImageService.takePhoto();

      expect(result).toBeNull();
    });

    it("saves image and returns path when photo is taken", async () => {
      jest
        .spyOn(ImageService, "requestCameraPermission")
        .mockResolvedValue(true);

      (ImagePicker.launchCameraAsync as jest.Mock).mockResolvedValue({
        canceled: false,
        assets: [{ uri: "camera://photo.jpg" }],
      });

      jest
        .spyOn<any, any>(ImageService as any, "saveImage")
        .mockResolvedValue("items/item_123.jpg");

      const result = await ImageService.takePhoto();

      expect(result).toBe("items/item_123.jpg");
    });
  });

  describe("pickImageFromGallery", () => {
    it("throws error when gallery permission is denied", async () => {
      (
        ImagePicker.requestMediaLibraryPermissionsAsync as jest.Mock
      ).mockResolvedValue({ status: "denied" });

      await expect(ImageService.pickImageFromGallery()).rejects.toThrow(
        "Gallery permission was not granted",
      );
    });

    it("returns null when user cancels gallery picker", async () => {
      (
        ImagePicker.requestMediaLibraryPermissionsAsync as jest.Mock
      ).mockResolvedValue({ status: "granted" });

      (ImagePicker.launchImageLibraryAsync as jest.Mock).mockResolvedValue({
        canceled: true,
      });

      const result = await ImageService.pickImageFromGallery();

      expect(result).toBeNull();
    });
  });

  describe("deleteImage", () => {
    it("deletes image if it exists", async () => {
      (FileSystem.getInfoAsync as jest.Mock).mockResolvedValue({
        exists: true,
      });
      (FileSystem.deleteAsync as jest.Mock).mockResolvedValue(undefined);

      await ImageService.deleteImage("items/image.jpg");

      expect(FileSystem.deleteAsync).toHaveBeenCalledWith("items/image.jpg");
    });

    it("does nothing if image does not exist", async () => {
      (FileSystem.getInfoAsync as jest.Mock).mockResolvedValue({
        exists: false,
      });

      await ImageService.deleteImage("items/image.jpg");

      expect(FileSystem.deleteAsync).not.toHaveBeenCalled();
    });
  });

  describe("imageExists", () => {
    it("returns true if image exists", async () => {
      (FileSystem.getInfoAsync as jest.Mock).mockResolvedValue({
        exists: true,
      });

      const result = await ImageService.imageExists("items/image.jpg");

      expect(result).toBe(true);
    });

    it("returns false if image does not exist", async () => {
      (FileSystem.getInfoAsync as jest.Mock).mockResolvedValue({
        exists: false,
      });

      const result = await ImageService.imageExists("items/image.jpg");

      expect(result).toBe(false);
    });

    it("returns false on filesystem error", async () => {
      (FileSystem.getInfoAsync as jest.Mock).mockRejectedValue(new Error());

      const result = await ImageService.imageExists("items/image.jpg");

      expect(result).toBe(false);
    });
  });
  describe("saveImageFromUrl", () => {
    it("downloads and saves image from URL successfully", async () => {
      const mockUrl = "https://example.com/image.jpg";
      const expectedPath = expect.stringContaining("items/item_");

      (FileSystem.getInfoAsync as jest.Mock).mockResolvedValue({
        exists: true,
      });
      (FileSystem.downloadAsync as jest.Mock).mockResolvedValue({
        uri: "items/item_123.jpg",
      });

      const result = await ImageService.saveImageFromUrl(mockUrl);

      expect(FileSystem.downloadAsync).toHaveBeenCalledWith(
        mockUrl,
        expectedPath,
      );
      expect(result).toBe("items/item_123.jpg");
    });

    it("creates directory before downloading if it does not exist", async () => {
      const mockUrl = "https://example.com/image.jpg";

      (FileSystem.getInfoAsync as jest.Mock).mockResolvedValue({
        exists: false,
      });
      (FileSystem.makeDirectoryAsync as jest.Mock).mockResolvedValue(undefined);
      (FileSystem.downloadAsync as jest.Mock).mockResolvedValue({
        uri: "items/item_123.jpg",
      });

      await ImageService.saveImageFromUrl(mockUrl);

      expect(FileSystem.makeDirectoryAsync).toHaveBeenCalledWith(
        expect.stringContaining("items/"),
        { intermediates: true },
      );
      expect(FileSystem.downloadAsync).toHaveBeenCalled();
    });

    it("returns null when download fails", async () => {
      const mockUrl = "https://example.com/image.jpg";

      (FileSystem.getInfoAsync as jest.Mock).mockResolvedValue({
        exists: true,
      });
      (FileSystem.downloadAsync as jest.Mock).mockRejectedValue(
        new Error("Network error"),
      );

      const result = await ImageService.saveImageFromUrl(mockUrl);

      expect(result).toBeNull();
    });

    it("returns null when URL is invalid", async () => {
      const mockUrl = "invalid-url";

      (FileSystem.getInfoAsync as jest.Mock).mockResolvedValue({
        exists: true,
      });
      (FileSystem.downloadAsync as jest.Mock).mockRejectedValue(
        new Error("Invalid URL"),
      );

      const result = await ImageService.saveImageFromUrl(mockUrl);

      expect(result).toBeNull();
    });
  });
});
