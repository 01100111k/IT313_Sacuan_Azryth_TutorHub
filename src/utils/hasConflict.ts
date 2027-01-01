import type { TutorSession } from "@/types/tutoring";

// Times are 24-hour "HH:MM" text, so comparing them as text also compares
// them as times. Strict < means sessions that only touch do not conflict.
export function hasConflict(
  candidate: TutorSession,
  bookedSessions: TutorSession[]
): TutorSession | null {
  const conflict = bookedSessions.find(
    (booked) =>
      booked.id !== candidate.id &&
      booked.day === candidate.day &&
      candidate.start_time < booked.end_time &&
      booked.start_time < candidate.end_time
  );

  return conflict ?? null;
}
