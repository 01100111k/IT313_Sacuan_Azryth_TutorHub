import { useCallback, useEffect, useState } from "react";

import { fetchSessions } from "@/services/sessionsApi";
import type { TutorSession } from "@/types/tutoring";

export function useSessions() {
  const [sessions, setSessions] = useState<TutorSession[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefetching, setIsRefetching] = useState(false);
  const [isError, setIsError] = useState(false);

  const load = useCallback(async () => {
    try {
      setSessions(await fetchSessions());
      setIsError(false);
    } catch {
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const refetch = useCallback(async () => {
    setIsRefetching(true);
    await load();
    setIsRefetching(false);
  }, [load]);

  return { sessions, isLoading, isRefetching, isError, refetch };
}
