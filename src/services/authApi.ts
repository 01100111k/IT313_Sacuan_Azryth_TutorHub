import type { Session } from "@supabase/supabase-js";

import { supabase } from "@/services/supabase";

export type Credentials = {
  email: string;
  password: string;
};

export type SignUpResult = "signedIn" | "confirmEmail" | "emailTaken";

export async function signIn({ email, password }: Credentials) {
  const { error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password,
  });

  if (error) {
    throw error;
  }
}

export async function signUp({
  email,
  password,
}: Credentials): Promise<SignUpResult> {
  const { data, error } = await supabase.auth.signUp({
    email: email.trim(),
    password,
  });

  if (error) {
    throw error;
  }

  if (data.session) {
    return "signedIn";
  }

  // When email confirmation is on, Supabase reports an existing account as
  // a user without identities instead of an error.
  return data.user?.identities?.length === 0 ? "emailTaken" : "confirmEmail";
}

export async function signOut() {
  // "local" signs out this phone only, not the user's other devices.
  const { error } = await supabase.auth.signOut({ scope: "local" });

  if (error) {
    throw error;
  }
}

// Calls the listener once with the restored session, then on every change.
export function onSessionChange(
  listener: (session: Session | null) => void
): () => void {
  const { data } = supabase.auth.onAuthStateChange((_event, session) =>
    listener(session)
  );

  return () => data.subscription.unsubscribe();
}
