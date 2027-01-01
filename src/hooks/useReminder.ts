import { useCallback, useEffect, useState } from "react";
import { Alert, AppState } from "react-native";

import {
  cancelReminder,
  isReminderSet,
  onReminderReceived,
  scheduleReminder,
} from "@/services/reminders";
import type { TutorSession } from "@/types/tutoring";
import { showPermissionAlert } from "@/utils/showPermissionAlert";

export function useReminder(sessionId: number) {
  const [isSet, setIsSet] = useState(false);
  const [isPending, setIsPending] = useState(false);

  const refresh = useCallback(async () => {
    try {
      setIsSet(await isReminderSet(sessionId));
    } catch {
      setIsSet(false);
    }
  }, [sessionId]);

  // The reminder can fire while this screen is open or in the background,
  // so check again in both cases.
  useEffect(() => {
    refresh();

    const removeListener = onReminderReceived(refresh);
    const appState = AppState.addEventListener("change", (state) => {
      if (state === "active") {
        refresh();
      }
    });

    return () => {
      removeListener();
      appState.remove();
    };
  }, [refresh]);

  async function toggle(session: TutorSession) {
    setIsPending(true);

    try {
      if (isSet) {
        await cancelReminder(sessionId);
      } else {
        const result = await scheduleReminder(session);

        if (result !== "scheduled") {
          showPermissionAlert(
            result,
            "Notifications are off",
            "TutorHub needs notifications to remind you."
          );
        }
      }

      await refresh();
    } catch {
      Alert.alert("Reminder not changed", "Something went wrong. Try again.");
    } finally {
      setIsPending(false);
    }
  }

  return { isSet, isPending, toggle };
}
