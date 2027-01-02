import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type ProfileState = {
  // One photo for each user id, so accounts on one phone stay separate.
  photoUris: Record<string, string | null>;
  setPhotoUri: (userId: string, photoUri: string | null) => void;
};

export const useProfileStore = create<ProfileState>()(
  persist(
    (set) => ({
      photoUris: {},
      setPhotoUri: (userId, photoUri) =>
        set((state) => ({
          photoUris: { ...state.photoUris, [userId]: photoUri },
        })),
    }),
    {
      // v2: v1 stored a single photo that every account shared.
      name: "tutorhub:profile:v2",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
