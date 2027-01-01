import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

import PrimaryButton from "@/components/PrimaryButton";

type StatusViewProps = {
  message: string;
  loading?: boolean;
  onRetry?: () => void;
};

export default function StatusView({
  message,
  loading = false,
  onRetry,
}: StatusViewProps) {
  return (
    <View style={styles.container}>
      {loading && <ActivityIndicator size="large" color="#172554" />}

      <Text style={styles.message}>{message}</Text>

      {onRetry && (
        <View style={styles.action}>
          <PrimaryButton title="Retry" onPress={onRetry} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    gap: 16,
  },

  message: {
    fontSize: 15,
    color: "#475569",
    textAlign: "center",
  },

  action: {
    alignSelf: "stretch",
  },
});
