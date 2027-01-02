import { Platform } from "react-native";
import * as Notifications from "expo-notifications";

import type { PermissionRefusal } from "@/services/device";
import type { TutorSession } from "@/types/tutoring";

// A short delay makes the reminder easy to test and demonstrate.
export const REMINDER_SECONDS = 10;

const CHANNEL_ID = "session-reminders";

// Without a handler choice, a sound would play while the app is open.
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

function getReminderId(sessionId: number) {
  return `session-${sessionId}`;
}

export async function isReminderSet(sessionId: number): Promise<boolean> {
  const scheduled = await Notifications.getAllScheduledNotificationsAsync();

  return scheduled.some(
    (item) => item.identifier === getReminderId(sessionId)
  );
}

export async function scheduleReminder(
  session: TutorSession
): Promise<"scheduled" | PermissionRefusal> {
  // Android 13 and later only ask for permission once a channel exists.
  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
      name: "Session reminders",
      importance: Notifications.AndroidImportance.HIGH,
    });
  }

  const permission = await Notifications.requestPermissionsAsync();

  if (!permission.granted) {
    return permission.canAskAgain ? "denied" : "blocked";
  }

  await Notifications.scheduleNotificationAsync({
    identifier: getReminderId(session.id),
    content: {
      title: `${session.subject} is coming up`,
      body: `${session.day} at ${session.start_time} in ${session.room}`,
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: REMINDER_SECONDS,
      channelId: CHANNEL_ID,
    },
  });

  return "scheduled";
}

export async function cancelReminder(sessionId: number): Promise<void> {
  await Notifications.cancelScheduledNotificationAsync(
    getReminderId(sessionId)
  );
}

export async function cancelAllReminders(): Promise<void> {
  await Notifications.cancelAllScheduledNotificationsAsync();
}

export function onReminderReceived(listener: () => void): () => void {
  const subscription =
    Notifications.addNotificationReceivedListener(listener);

  return () => subscription.remove();
}
