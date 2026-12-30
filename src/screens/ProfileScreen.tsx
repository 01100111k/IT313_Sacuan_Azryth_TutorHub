
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        <Ionicons
          name="person-outline"
          size={48}
          color="#2563EB"
        />
      </View>

      <Text style={styles.title}>Profile</Text>

      <Text style={styles.subtitle}>
        Manage your student profile.
      </Text>

      <Text style={styles.description}>
        Your account information will appear here.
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

  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#DBEAFE",
    alignItems: "center",
    justifyContent: "center",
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
