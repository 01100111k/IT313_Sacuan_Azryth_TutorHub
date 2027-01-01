import { useState } from "react";
import { Alert } from "react-native";

import { getPosition } from "@/services/device";
import type { Coordinates } from "@/utils/distance";
import { showPermissionAlert } from "@/utils/showPermissionAlert";

// position is null while the sort is off.
export function useNearestFirst() {
  const [position, setPosition] = useState<Coordinates | null>(null);
  const [isPending, setIsPending] = useState(false);

  async function toggle() {
    if (isPending) {
      return;
    }

    if (position) {
      setPosition(null);
      return;
    }

    setIsPending(true);

    try {
      const result = await getPosition();

      if (result.status === "success") {
        setPosition(result.position);
        return;
      }

      showPermissionAlert(
        result.status,
        "Location permission needed",
        "TutorHub uses your location to sort sessions by distance."
      );
    } catch {
      Alert.alert(
        "Location not found",
        "Turn on GPS and try again."
      );
    } finally {
      setIsPending(false);
    }
  }

  return { position, isPending, toggle };
}
