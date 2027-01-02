import { useMutation } from "@tanstack/react-query";

import { signIn, signUp } from "@/services/authApi";

export function useSignIn() {
  return useMutation({ mutationFn: signIn });
}

export function useSignUp() {
  return useMutation({ mutationFn: signUp });
}
