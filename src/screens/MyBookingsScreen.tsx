
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function MyBookingsScreen() {
  return (
    <View style={styles.container}>
      <Ionicons
        name="calendar-outline"
        size={64}
        color="#2563EB"
      />

      <Text style={styles.title}>My Bookings</Text>

      <Text style={styles.subtitle}>
        No bookings yet.
      </Text>

      <Text style={styles.description}>
        Your booked tutoring sessions will appear here.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FB",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#172554",
    marginTop: 16,
  },

  subtitle: {
    fontSize: 16,
    color: "#475569",
    marginTop: 8,
  },

  description: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "center",
    marginTop: 8,
    lineHeight: 21,
  },
});
