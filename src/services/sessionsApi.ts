import { sessions } from "@/data/sessions";
import type { TutorSession } from "@/types/tutoring";

// Stage 3 replaces the array with a Supabase query. Because this already
// returns a promise, the screens will not need to change.
export async function fetchSessions(): Promise<TutorSession[]> {
  return sessions;
}
