
import { memo } from "react";

import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import type { TutorSession } from "@/types/tutoring";
import { formatDistance } from "@/utils/formatDistance";

type SessionCardProps = {
  session: TutorSession;
  booked: boolean;
  checkedIn?: boolean;
  conflict?: boolean;
  distance?: number;
  onPress: (sessionId: number) => void;
};

function SessionCard({
  session,
  booked,
  checkedIn = false,
  conflict = false,
  distance,
  onPress,
}: SessionCardProps) {
  return (
    <Pressable
      onPress={() => onPress(session.id)}
      style={({ pressed }) => [
        styles.card,
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.header}>
        <View
          style={[
            styles.avatar,
            { backgroundColor: session.color },
          ]}
        >
          <Text style={styles.initial}>
            {session.subject.charAt(0)}
          </Text>
        </View>

        <View style={styles.info}>
          <Text style={styles.subject}>
            {session.subject}
          </Text>

          <Text style={styles.category}>
            {session.category}
          </Text>
        </View>
      </View>

      <Text style={styles.details}>
        {session.tutor}
      </Text>

      <Text style={styles.details}>
        {session.day} · {session.start_time} – {session.end_time}
      </Text>

      <Text style={styles.description} numberOfLines={2}>
        {session.description}
      </Text>

      {distance !== undefined && (
        <Text style={styles.distance}>{formatDistance(distance)}</Text>
      )}

      {booked && (
        <Text style={styles.badge}>
          {checkedIn ? "Checked in" : "Booked"}
        </Text>
      )}

      {conflict && (
        <Text style={[styles.badge, styles.conflict]}>Conflict</Text>
      )}
    </Pressable>
  );
}

// The list re-renders on every key press in the search box. memo skips the
// cards whose props did not change.
export default memo(SessionCard);

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    gap: 10,
    ...Platform.select({
      ios: {
        shadowColor: "#000000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 6,
      },
      android: {
        elevation: 3,
      },
    }),
  },

  pressed: {
    opacity: 0.75,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
  },

  initial: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "bold",
  },

  info: {
    flex: 1,
  },

  subject: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#172554",
  },

  category: {
    fontSize: 13,
    color: "#64748B",
  },

  details: {
    fontSize: 14,
    color: "#475569",
  },

  description: {
    fontSize: 14,
    color: "#64748B",
    lineHeight: 20,
  },

  distance: {
    fontSize: 13,
    fontWeight: "600",
    color: "#2563EB",
  },

  badge: {
    alignSelf: "flex-start",
    backgroundColor: "#DCFCE7",
    color: "#15803D",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 8,
    fontWeight: "600",
  },

  conflict: {
    backgroundColor: "#FEF3C7",
    color: "#92400E",
  },
});
