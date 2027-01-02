// The Postgres code for breaking a unique rule.
const UNIQUE_VIOLATION = "23505";

export function getBookingErrorMessage(error: unknown): string {
  if (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === UNIQUE_VIOLATION
  ) {
    return "You already booked this session.";
  }

  return "Could not save your booking. Check your connection and try again.";
}
