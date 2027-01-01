import { ScrollView, StyleSheet, Text, View } from "react-native";

import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../navigation/types";

import { sessions } from "../data/sessions";

type Props = NativeStackScreenProps<RootStackParamList, "BookSession">;

export default function BookSessionScreen({ route }: Props) {
  const { sessionId } = route.params;

  const session = sessions.find((item) => item.id === sessionId);

  if (!session) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.details}>Session not found.</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.card}>
        <Text style={styles.subject}>{session.subject}</Text>
        <Text style={styles.details}>{session.tutor}</Text>
        <Text style={styles.details}>
          {session.day} · {session.start_time} – {session.end_time}
        </Text>
        <Text style={styles.details}>{session.room}</Text>
      </View>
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

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    gap: 6,
  },

  subject: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#172554",
  },

  details: {
    fontSize: 14,
    color: "#475569",
  },

  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F5F7FB",
  },
});
