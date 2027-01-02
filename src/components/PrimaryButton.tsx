import { Pressable, StyleSheet, Text } from "react-native";

type PrimaryButtonProps = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  variant?: "primary" | "secondary" | "danger";
};

export default function PrimaryButton({
  title,
  onPress,
  disabled = false,
  variant = "primary",
}: PrimaryButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        styles[variant],
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      <Text style={[styles.text, styles[`${variant}Text`]]}>
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 12,
    borderWidth: 1,
    paddingVertical: 15,
    paddingHorizontal: 16,
    alignItems: "center",
  },

  primary: {
    backgroundColor: "#172554",
    borderColor: "#172554",
  },

  secondary: {
    backgroundColor: "#FDB813",
    borderColor: "#FDB813",
  },

  danger: {
    backgroundColor: "#FFFFFF",
    borderColor: "#DC2626",
  },

  pressed: {
    opacity: 0.75,
  },

  disabled: {
    opacity: 0.5,
  },

  text: {
    fontSize: 16,
    fontWeight: "bold",
  },

  primaryText: {
    color: "#FFFFFF",
  },

  secondaryText: {
    color: "#172554",
  },

  dangerText: {
    color: "#DC2626",
  },
});
