import * as ImagePicker from "expo-image-picker";

// "blocked" means the system will not ask again, so only Settings can help.
export type PermissionRefusal = "denied" | "blocked";

export type PhotoResult =
  | { status: "success"; uri: string }
  | { status: "canceled" }
  | { status: PermissionRefusal };

const photoOptions: ImagePicker.ImagePickerOptions = {
  mediaTypes: ["images"],
  allowsEditing: true,
  aspect: [1, 1],
  quality: 0.7,
};

function getRefusal(permission: { canAskAgain: boolean }): PermissionRefusal {
  return permission.canAskAgain ? "denied" : "blocked";
}

function toPhotoResult(result: ImagePicker.ImagePickerResult): PhotoResult {
  if (result.canceled) {
    return { status: "canceled" };
  }

  return { status: "success", uri: result.assets[0].uri };
}

export async function choosePhoto(): Promise<PhotoResult> {
  // The system photo picker needs no permission for images.
  return toPhotoResult(
    await ImagePicker.launchImageLibraryAsync(photoOptions)
  );
}

export async function takePhoto(): Promise<PhotoResult> {
  const permission = await ImagePicker.requestCameraPermissionsAsync();

  if (!permission.granted) {
    return { status: getRefusal(permission) };
  }

  return toPhotoResult(await ImagePicker.launchCameraAsync(photoOptions));
}
