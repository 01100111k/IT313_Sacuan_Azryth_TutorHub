import { supabase } from "@/services/supabase";
import type { Booking } from "@/types/tutoring";

export type NewBooking = Pick<
  Booking,
  "session_id" | "student_id" | "topic"
>;

// There is no user filter here on purpose. Row Level Security in the
// database returns only the rows of the signed-in user.
export async function fetchBookings(): Promise<Booking[]> {
  const { data, error } = await supabase
    .from("bookings")
    .select("*")
    .order("created_at");

  if (error) {
    throw error;
  }

  return data;
}

export async function createBooking(booking: NewBooking): Promise<void> {
  const { error } = await supabase.from("bookings").insert(booking);

  if (error) {
    throw error;
  }
}

export async function deleteBooking(bookingId: number): Promise<void> {
  const { error } = await supabase
    .from("bookings")
    .delete()
    .eq("id", bookingId);

  if (error) {
    throw error;
  }
}

export async function saveCheckIn(bookingId: number): Promise<void> {
  // single() turns "no row was updated" into an error.
  const { error } = await supabase
    .from("bookings")
    .update({ checked_in: true })
    .eq("id", bookingId)
    .select("id")
    .single();

  if (error) {
    throw error;
  }
}
