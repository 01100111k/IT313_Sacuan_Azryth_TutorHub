import {
  isAuthError,
  isAuthRetryableFetchError,
} from "@supabase/supabase-js";

const messages: Record<string, string> = {
  invalid_credentials: "Wrong email or password.",
  email_not_confirmed: "Open the link we emailed you, then log in.",
  user_already_exists: "This email already has an account. Log in instead.",
  email_exists: "This email already has an account. Log in instead.",
  email_address_invalid: "Use a different email address.",
  weak_password: "Choose a stronger password.",
  over_request_rate_limit: "Too many tries. Wait a minute, then try again.",
  over_email_send_rate_limit:
    "Too many sign-ups right now. Try again in an hour.",
};

// Turns any login or register error into text a student can act on.
export function getAuthErrorMessage(error: unknown): string {
  if (isAuthRetryableFetchError(error)) {
    return "Could not connect. Check your internet and try again.";
  }

  const code = isAuthError(error) ? error.code : undefined;

  return (
    (code ? messages[code] : undefined) ??
    "Something went wrong. Please try again."
  );
}
