import { Alert } from "react-native";

import { useAuth } from "@/context/AuthContext";
import { choosePhoto, takePhoto } from "@/services/device";
import type { PhotoResult } from "@/services/device";
import { useProfileStore } from "@/store/useProfileStore";
import { showPermissionAlert } from "@/utils/showPermissionAlert";

export function useProfilePhoto() {
  const { session } = useAuth();
  const userId = session?.user.id ?? "";

  const photoUri = useProfileStore(
    (state) => state.photoUris[userId] ?? null
  );
  const savePhotoUri = useProfileStore((state) => state.setPhotoUri);

  function setPhotoUri(uri: string | null) {
    savePhotoUri(userId, uri);
  }

  async function updatePhoto(getPhoto: () => Promise<PhotoResult>) {
    try {
      const result = await getPhoto();

      if (result.status === "canceled") {
        return;
      }

      if (result.status === "success") {
        setPhotoUri(result.uri);
        return;
      }

      showPermissionAlert(
        result.status,
        "Camera permission needed",
        "TutorHub needs the camera to take your profile photo."
      );
    } catch {
      Alert.alert("Photo not changed", "Something went wrong. Try again.");
    }
  }

  return {
    photoUri,
    choose: () => updatePhoto(choosePhoto),
    take: () => updatePhoto(takePhoto),
    clear: () => setPhotoUri(null),
  };
}
