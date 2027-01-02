import { useState } from "react";

import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import AuthFormLayout from "@/components/AuthFormLayout";
import FormField from "@/components/FormField";
import FormMessage from "@/components/FormMessage";
import PrimaryButton from "@/components/PrimaryButton";
import { useSignIn } from "@/hooks/useAuthActions";
import type { AuthStackParamList } from "@/navigation/authTypes";
import { getAuthErrorMessage } from "@/utils/getAuthErrorMessage";
import { validateLogin } from "@/utils/validateAuth";
import type { AuthFormErrors } from "@/utils/validateAuth";

type Props = NativeStackScreenProps<AuthStackParamList, "Login">;

export default function LoginScreen({ navigation }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<AuthFormErrors>({});

  const signIn = useSignIn();

  function handleSubmit() {
    const nextErrors = validateLogin({ email, password });
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      // The navigator switches by itself once the session changes.
      signIn.mutate({ email, password });
    }
  }

  return (
    <AuthFormLayout
      title="TutorHub"
      subtitle="Sign in to book a peer tutor."
      linkText="New here? Create an account"
      onLinkPress={() => navigation.navigate("Register")}
    >
      <FormField
        label="Email"
        placeholder="you@example.com"
        value={email}
        onChangeText={setEmail}
        error={errors.email}
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
        autoCorrect={false}
      />

      <FormField
        label="Password"
        placeholder="At least 6 characters"
        value={password}
        onChangeText={setPassword}
        error={errors.password}
        secureTextEntry
        autoCapitalize="none"
        autoComplete="current-password"
      />

      {signIn.isError && (
        <FormMessage
          tone="error"
          message={getAuthErrorMessage(signIn.error)}
        />
      )}

      <PrimaryButton
        title={signIn.isPending ? "Logging in..." : "Log in"}
        onPress={handleSubmit}
        disabled={signIn.isPending}
      />
    </AuthFormLayout>
  );
}
