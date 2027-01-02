import { Alert, Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import PrimaryButton from "@/components/PrimaryButton";
import { useAuth } from "@/context/AuthContext";
import { useSignOut } from "@/hooks/useAuthActions";
import { useBookings } from "@/hooks/useBookings";
import { useProfilePhoto } from "@/hooks/useProfilePhoto";

export default function ProfileScreen() {
  const { session } = useAuth();
  const { photoUri, choose, take, clear } = useProfilePhoto();
  const signOut = useSignOut();
  const { bookings } = useBookings();

  const checkedInCount = bookings.filter((item) => item.checked_in).length;

  function handleSignOut() {
    signOut.mutate(undefined, {
      onError: () =>
        Alert.alert(
          "Could not log out",
          "Check your connection and try again."
        ),
    });
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <View style={styles.avatar}>
        {photoUri ? (
          <Image
            source={{ uri: photoUri }}
            style={styles.photo}
            accessibilityLabel="Profile photo"
            // The saved file can be removed by the system.
            onError={clear}
          />
        ) : (
          <Ionicons name="person-outline" size={56} color="#2563EB" />
        )}
      </View>

      <Text style={styles.email}>{session?.user.email}</Text>

      <Text style={styles.summary}>
        {bookings.length === 1 ? "1 booking" : `${bookings.length} bookings`}
        {` · ${checkedInCount} checked in`}
      </Text>

      <View style={styles.actions}>
        <PrimaryButton title="Choose photo" onPress={choose} />
        <PrimaryButton title="Take photo" onPress={take} />
        <PrimaryButton
          title={signOut.isPending ? "Logging out..." : "Log out"}
          variant="danger"
          onPress={handleSignOut}
          disabled={signOut.isPending}
        />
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
    alignItems: "center",
    padding: 24,
  },

  avatar: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 3,
    borderColor: "#FDB813",
    backgroundColor: "#DBEAFE",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },

  photo: {
    width: "100%",
    height: "100%",
  },

  email: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#172554",
    marginTop: 16,
  },

  summary: {
    fontSize: 14,
    color: "#64748B",
    marginTop: 4,
  },

  actions: {
    alignSelf: "stretch",
    gap: 12,
    marginTop: 24,
  },
});
