import { Image, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import PrimaryButton from "@/components/PrimaryButton";
import { useProfilePhoto } from "@/hooks/useProfilePhoto";

export default function ProfileScreen() {
  const { photoUri, choose, take, clear } = useProfilePhoto();

  return (
    <View style={styles.container}>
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

      <Text style={styles.title}>Profile</Text>

      <Text style={styles.description}>
        Your account information will appear here.
      </Text>

      <View style={styles.actions}>
        <PrimaryButton title="Choose photo" onPress={choose} />
        <PrimaryButton title="Take photo" onPress={take} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FB",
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

  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#172554",
    marginTop: 16,
  },

  description: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "center",
    marginTop: 8,
  },

  actions: {
    alignSelf: "stretch",
    gap: 12,
    marginTop: 24,
  },
});
