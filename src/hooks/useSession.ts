import { useSessions } from "@/hooks/useSessions";

// Reads from the same cached list, so opening a session needs no request.
export function useSession(sessionId: number) {
  const { sessions, isLoading, isError, refetch } = useSessions();

  const session = sessions.find((item) => item.id === sessionId);

  return { session, isLoading, isError, refetch };
}
