import type { TutorSession } from "@/types/tutoring";

// Tells the Supabase client which tables and columns exist. The app only
// reads sessions, so nothing can be inserted or updated.
export type Database = {
  public: {
    Tables: {
      sessions: {
        Row: TutorSession;
        Insert: never;
        Update: never;
        Relationships: [];
      };
    };
    Views: Record<never, never>;
    Functions: Record<never, never>;
  };
};
