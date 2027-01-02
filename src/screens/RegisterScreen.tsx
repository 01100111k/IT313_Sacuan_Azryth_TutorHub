import { useState } from "react";

import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import AuthFormLayout from "@/components/AuthFormLayout";
import FormField from "@/components/FormField";
import FormMessage from "@/components/FormMessage";
import PrimaryButton from "@/components/PrimaryButton";
import { useSignUp } from "@/hooks/useAuthActions";
import type { AuthStackParamList } from "@/navigation/authTypes";
import { getAuthErrorMessage } from "@/utils/getAuthErrorMessage";
import { validateRegister } from "@/utils/validateAuth";
import type { AuthFormErrors } from "@/utils/validateAuth";

type Props = NativeStackScreenProps<AuthStackParamList, "Register">;

export default function RegisterScreen({ navigation }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<AuthFormErrors>({});

  const signUp = useSignUp();

  function handleSubmit() {
    const nextErrors = validateRegister({
      email,
      password,
      confirmPassword,
    });
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      signUp.mutate({ email, password });
    }
  }

  return (
    <AuthFormLayout
      title="Create account"
      subtitle="Register to book tutoring sessions."
      linkText="Already have an account? Log in"
      onLinkPress={() => navigation.goBack()}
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
        autoComplete="new-password"
      />

      <FormField
        label="Confirm password"
        placeholder="Type the password again"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        error={errors.confirmPassword}
        secureTextEntry
        autoCapitalize="none"
        autoComplete="new-password"
      />

      {signUp.isError && (
        <FormMessage
          tone="error"
          message={getAuthErrorMessage(signUp.error)}
        />
      )}

      {signUp.data === "emailTaken" && (
        <FormMessage
          tone="error"
          message="This email already has an account. Log in instead."
        />
      )}

      {signUp.data === "confirmEmail" && (
        <FormMessage
          tone="success"
          message="Account created. Open the link we emailed you, then log in."
        />
      )}

      <PrimaryButton
        title={signUp.isPending ? "Creating account..." : "Register"}
        onPress={handleSubmit}
        disabled={signUp.isPending}
      />
    </AuthFormLayout>
  );
}
