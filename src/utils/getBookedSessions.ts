import type { Booking, TutorSession } from "@/types/tutoring";

export function getBookedSessions(
  sessions: TutorSession[],
  bookings: Booking[]
): TutorSession[] {
  const bookedIds = new Set(bookings.map((booking) => booking.session_id));

  return sessions.filter((session) => bookedIds.has(session.id));
}
