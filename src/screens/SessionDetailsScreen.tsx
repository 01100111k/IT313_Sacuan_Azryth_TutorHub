
import { useLayoutEffect } from "react";

import {
  ActivityIndicator,
  View,
  Text,
  ScrollView,
  StyleSheet,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "@/navigation/types";

import PrimaryButton from "@/components/PrimaryButton";
import { useCheckIn } from "@/hooks/useCheckIn";
import { useReminder } from "@/hooks/useReminder";
import { useSession } from "@/hooks/useSession";

type Props = NativeStackScreenProps<
  RootStackParamList,
  "SessionDetails"
>;

export default function SessionDetailsScreen({
  route,
  navigation,
}: Props) {
  const { sessionId } = route.params;

  const { session, isLoading, isError } = useSession(sessionId);
  const reminder = useReminder(sessionId);
  const checkIn = useCheckIn();

  const subject = session?.subject;

  useLayoutEffect(() => {
    if (subject) {
      navigation.setOptions({ title: subject });
    }
  }, [navigation, subject]);

  if (isLoading) {
    return (
      <View style={styles.emptyContainer}>
        <ActivityIndicator size="large" color="#172554" />
      </View>
    );
  }

  if (!session) {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons
          name="alert-circle-outline"
          size={48}
          color="#64748B"
        />

        <Text style={styles.emptyText}>
          {isError
            ? "Could not load this session."
            : "Session not found."}
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.headerCard}>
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

        <Text style={styles.title}>
          {session.subject}
        </Text>

        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>
            {session.category}
          </Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>
          About this session
        </Text>

        <Text style={styles.description}>
          {session.description}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>
          Session Information
        </Text>

        <View style={styles.infoRow}>
          <Ionicons
            name="person-outline"
            size={24}
            color="#2563EB"
          />

          <View style={styles.infoContent}>
            <Text style={styles.label}>Tutor</Text>
            <Text style={styles.value}>
              {session.tutor}
            </Text>
          </View>
        </View>

        <View style={styles.infoRow}>
          <Ionicons
            name="calendar-outline"
            size={24}
            color="#2563EB"
          />

          <View style={styles.infoContent}>
            <Text style={styles.label}>Day</Text>
            <Text style={styles.value}>
              {session.day}
            </Text>
          </View>
        </View>

        <View style={styles.infoRow}>
          <Ionicons
            name="time-outline"
            size={24}
            color="#2563EB"
          />

          <View style={styles.infoContent}>
            <Text style={styles.label}>Time</Text>
            <Text style={styles.value}>
              {session.start_time} - {session.end_time}
            </Text>
          </View>
        </View>

        <View style={styles.infoRow}>
          <Ionicons
            name="location-outline"
            size={24}
            color="#2563EB"
          />

          <View style={styles.infoContent}>
            <Text style={styles.label}>Room</Text>
            <Text style={styles.value}>
              {session.room}
            </Text>
          </View>
        </View>

        <View style={styles.infoRow}>
          <Ionicons
            name="people-outline"
            size={24}
            color="#2563EB"
          />

          <View style={styles.infoContent}>
            <Text style={styles.label}>
              Available Seats
            </Text>

            <Text style={styles.value}>
              {session.seats} seats
            </Text>
          </View>
        </View>
      </View>

      <PrimaryButton
        title="Book this session"
        onPress={() =>
          navigation.navigate("BookSession", { sessionId })
        }
      />

      <PrimaryButton
        title={reminder.isSet ? "Cancel reminder" : "Remind me"}
        onPress={() => reminder.toggle(session)}
        disabled={reminder.isPending}
      />

      <PrimaryButton
        title={checkIn.isPending ? "Checking location..." : "Check in"}
        onPress={() => checkIn.checkIn(session)}
        disabled={checkIn.isPending}
      />

      {checkIn.message && (
        <Text style={styles.notice}>{checkIn.message}</Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FB",
  },

  content: {
    padding: 16,
    paddingBottom: 32,
    gap: 16,
  },

  headerCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
    gap: 12,
  },

  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
  },

  initial: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#FFFFFF",
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#172554",
    textAlign: "center",
  },

  categoryBadge: {
    backgroundColor: "#DBEAFE",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
  },

  categoryText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#2563EB",
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    gap: 16,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#172554",
  },

  description: {
    fontSize: 15,
    color: "#475569",
    lineHeight: 23,
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },

  infoContent: {
    flex: 1,
    gap: 4,
  },

  label: {
    fontSize: 13,
    color: "#64748B",
  },

  value: {
    fontSize: 15,
    fontWeight: "500",
    color: "#172554",
  },

  notice: {
    backgroundColor: "#FEF3C7",
    borderRadius: 12,
    padding: 12,
    fontSize: 14,
    color: "#92400E",
    textAlign: "center",
  },

  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F5F7FB",
    gap: 12,
  },

  emptyText: {
    fontSize: 16,
    color: "#64748B",
  },
});
