import type { Booking } from "@/types/tutoring";

export function makeBooking(changes: Partial<Booking> = {}): Booking {
  return {
    id: 1,
    user_id: "user-1",
    session_id: 1,
    student_id: "2023301234",
    topic: "Linked lists",
    checked_in: false,
    created_at: "2027-01-02T00:00:00Z",
    ...changes,
  };
}
