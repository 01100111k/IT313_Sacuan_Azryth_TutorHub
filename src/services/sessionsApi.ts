import { supabase } from "@/services/supabase";
import type { TutorSession } from "@/types/tutoring";

export async function fetchSessions(): Promise<TutorSession[]> {
  const { data, error } = await supabase
    .from("sessions")
    .select("*")
    .order("id");

  // Supabase returns errors instead of throwing them. TanStack Query needs
  // a thrown error to know that the request failed.
  if (error) {
    throw error;
  }

  return data;
}
