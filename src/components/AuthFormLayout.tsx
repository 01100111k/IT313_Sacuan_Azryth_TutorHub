import type { ReactNode } from "react";
import {
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
} from "react-native";

type AuthFormLayoutProps = {
  title: string;
  subtitle: string;
  linkText: string;
  onLinkPress: () => void;
  children: ReactNode;
};

export default function AuthFormLayout({
  title,
  subtitle,
  linkText,
  onLinkPress,
  children,
}: AuthFormLayoutProps) {
  return (
    <KeyboardAvoidingView style={styles.container} behavior="padding">
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>

        {children}

        <Pressable
          accessibilityRole="button"
          onPress={onLinkPress}
          hitSlop={12}
          style={styles.link}
        >
          <Text style={styles.linkText}>{linkText}</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FB",
  },

  content: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 24,
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#172554",
  },

  subtitle: {
    fontSize: 15,
    color: "#64748B",
    marginTop: 6,
    marginBottom: 28,
  },

  link: {
    alignSelf: "center",
    marginTop: 24,
  },

  linkText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#172554",
  },
});
