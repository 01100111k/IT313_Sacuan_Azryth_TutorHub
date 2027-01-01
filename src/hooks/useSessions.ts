import { useQuery } from "@tanstack/react-query";

import { fetchSessions } from "@/services/sessionsApi";
import type { TutorSession } from "@/types/tutoring";

export const sessionsKey = ["sessions"] as const;

// Sessions rarely change, so reuse the loaded list for five minutes.
const STALE_TIME_MS = 5 * 60 * 1000;

// A new [] on every render would defeat useMemo while the list loads.
const NO_SESSIONS: TutorSession[] = [];

export function useSessions() {
  const query = useQuery({
    queryKey: sessionsKey,
    queryFn: fetchSessions,
    staleTime: STALE_TIME_MS,
  });

  return {
    sessions: query.data ?? NO_SESSIONS,
    isLoading: query.isLoading,
    isRefetching: query.isRefetching,
    isError: query.isError,
    refetch: query.refetch,
  };
}
