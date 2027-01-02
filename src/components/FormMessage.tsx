import { StyleSheet, Text } from "react-native";

type FormMessageProps = {
  message: string;
  tone: "error" | "success";
};

// A message about the whole form, such as a failed request.
export default function FormMessage({ message, tone }: FormMessageProps) {
  return (
    <Text
      accessibilityLiveRegion="polite"
      style={[styles.message, styles[tone]]}
    >
      {message}
    </Text>
  );
}

const styles = StyleSheet.create({
  message: {
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
    fontSize: 14,
    textAlign: "center",
  },

  error: {
    backgroundColor: "#FEE2E2",
    color: "#B91C1C",
  },

  success: {
    backgroundColor: "#DCFCE7",
    color: "#15803D",
  },
});
