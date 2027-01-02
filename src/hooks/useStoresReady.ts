import { useEffect, useState } from "react";

import { useFilterStore } from "@/store/useFilterStore";
import { useProfileStore } from "@/store/useProfileStore";

// True once the saved filter and photo have been read from the phone.
export function useStoresReady(): boolean {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // allSettled, so a storage problem can never leave the app on Splash.
    Promise.allSettled([
      useFilterStore.persist.rehydrate(),
      useProfileStore.persist.rehydrate(),
    ]).then(() => setIsReady(true));
  }, []);

  return isReady;
}
