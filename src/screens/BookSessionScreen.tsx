import { useLayoutEffect, useState } from "react";

import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { useHeaderHeight } from "@react-navigation/elements";
import {
  initialWindowMetrics,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "@/navigation/types";

import FormField from "@/components/FormField";
import PrimaryButton from "@/components/PrimaryButton";
import { useSession } from "@/hooks/useSession";
import { validateBooking } from "@/utils/validateBooking";
import type { BookingFormErrors } from "@/utils/validateBooking";

type Props = NativeStackScreenProps<RootStackParamList, "BookSession">;

// An iOS modal is a sheet that starts a little below the status bar.
const IOS_SHEET_GAP = (initialWindowMetrics?.insets.top ?? 0) + 10;

export default function BookSessionScreen({ navigation, route }: Props) {
  const { sessionId } = route.params;

  const [studentId, setStudentId] = useState("");
  const [topic, setTopic] = useState("");
  const [errors, setErrors] = useState<BookingFormErrors>({});

  const headerHeight = useHeaderHeight();
  const insets = useSafeAreaInsets();

  const { session, isLoading, isError } = useSession(sessionId);

  const title = session ? `Book ${session.subject}` : "Book Session";

  useLayoutEffect(() => {
    navigation.setOptions({ title });
  }, [navigation, title]);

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
        <Text style={styles.details}>
          {isError
            ? "Could not load this session."
            : "Session not found."}
        </Text>
      </View>
    );
  }

  const { subject, day, start_time } = session;

  function handleSubmit() {
    const nextErrors = validateBooking({ studentId, topic });
    setErrors(nextErrors);

    if (nextErrors.studentId || nextErrors.topic) {
      return;
    }

    // Stage 4 will save the booking. For now, only confirm it.
    Alert.alert(
      "Form complete",
      `${subject}, ${day} at ${start_time}. Saving bookings comes later.`,
      [{ text: "OK", onPress: () => navigation.goBack() }],
      { cancelable: false }
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior="padding"
      keyboardVerticalOffset={
        headerHeight + (Platform.OS === "ios" ? IOS_SHEET_GAP : 0)
      }
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.card}>
          <Text style={styles.subject}>{subject}</Text>
          <Text style={styles.details}>{session.tutor}</Text>
          <Text style={styles.details}>
            {day} · {start_time} – {session.end_time}
          </Text>
          <Text style={styles.details}>{session.room}</Text>
        </View>

        <View>
          <FormField
            label="Student ID"
            placeholder="10-digit student ID"
            value={studentId}
            onChangeText={setStudentId}
            error={errors.studentId}
            keyboardType="number-pad"
            maxLength={10}
          />

          <FormField
            label="What do you need help with?"
            placeholder="For example, linked list exercises"
            value={topic}
            onChangeText={setTopic}
            error={errors.topic}
            multiline
          />
        </View>
      </ScrollView>

      <View
        style={[styles.footer, { paddingBottom: insets.bottom + 12 }]}
      >
        <PrimaryButton title="Book session" onPress={handleSubmit} />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FB",
  },

  content: {
    padding: 16,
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

  footer: {
    paddingHorizontal: 16,
    paddingTop: 12,
  },

  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F5F7FB",
  },
});
