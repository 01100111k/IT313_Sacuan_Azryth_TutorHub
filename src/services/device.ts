import * as ImagePicker from "expo-image-picker";
import * as Location from "expo-location";

import type { Coordinates } from "@/utils/distance";

// "blocked" means the system will not ask again, so only Settings can help.
export type PermissionRefusal = "denied" | "blocked";

export type PhotoResult =
  | { status: "success"; uri: string }
  | { status: "canceled" }
  | { status: PermissionRefusal };

export type PositionResult =
  | { status: "success"; position: Coordinates }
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

export async function getPosition(): Promise<PositionResult> {
  const permission = await Location.requestForegroundPermissionsAsync();

  if (!permission.granted) {
    return { status: getRefusal(permission) };
  }

  const { coords } = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.High,
  });

  return {
    status: "success",
    position: { lat: coords.latitude, lng: coords.longitude },
  };
}
