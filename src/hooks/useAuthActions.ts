import { useMutation } from "@tanstack/react-query";

import { signIn, signOut, signUp } from "@/services/authApi";
import { cancelAllReminders } from "@/services/reminders";

export function useSignIn() {
  return useMutation({ mutationFn: signIn });
}

export function useSignUp() {
  return useMutation({ mutationFn: signUp });
}

export function useSignOut() {
  return useMutation({
    mutationFn: signOut,
    onSuccess: async () => {
      // The next student on this phone should not get these reminders.
      await cancelAllReminders().catch(() => undefined);
    },
  });
}
