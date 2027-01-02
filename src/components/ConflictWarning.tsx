import { StyleSheet, Text, View } from "react-native";

import type { TutorSession } from "@/types/tutoring";

type ConflictWarningProps = {
  // The session that is already booked.
  conflict: TutorSession;
};

export default function ConflictWarning({ conflict }: ConflictWarningProps) {
  return (
    <View style={styles.container} accessibilityRole="alert">
      <Text style={styles.title}>Schedule conflict</Text>
      <Text style={styles.message}>
        {`You already booked ${conflict.subject} on ${conflict.day} ${conflict.start_time} – ${conflict.end_time}.`}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FEF3C7",
    borderWidth: 1,
    borderColor: "#FDB813",
    borderRadius: 12,
    padding: 14,
    gap: 4,
  },

  title: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#92400E",
  },

  message: {
    fontSize: 14,
    color: "#92400E",
  },
});
