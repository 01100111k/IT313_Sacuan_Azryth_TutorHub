import type { Booking, TutorSession } from "@/types/tutoring";

// Tells the Supabase client which tables and columns exist, and which
// values the app may send. The database fills in everything else.
export type Database = {
  public: {
    Tables: {
      sessions: {
        Row: TutorSession;
        Insert: never;
        Update: never;
        Relationships: [];
      };
      bookings: {
        Row: Booking;
        Insert: Pick<Booking, "session_id" | "student_id" | "topic">;
        Update: Pick<Booking, "checked_in">;
        Relationships: [];
      };
    };
    Views: Record<never, never>;
    Functions: Record<never, never>;
  };
};
