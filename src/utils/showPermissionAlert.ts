import { Alert, Linking } from "react-native";

import type { PermissionRefusal } from "@/services/device";

export function showPermissionAlert(
  refusal: PermissionRefusal,
  title: string,
  reason: string
) {
  if (refusal === "denied") {
    Alert.alert(title, `${reason} Tap the button again to allow it.`);
    return;
  }

  Alert.alert(title, `${reason} You can allow it in Settings.`, [
    { text: "Not now", style: "cancel" },
    { text: "Open Settings", onPress: () => Linking.openSettings() },
  ]);
}
