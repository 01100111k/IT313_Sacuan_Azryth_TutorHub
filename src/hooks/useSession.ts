import { useSessions } from "@/hooks/useSessions";

export function useSession(sessionId: number) {
  const { sessions, isLoading, isError } = useSessions();

  const session = sessions.find((item) => item.id === sessionId);

  return { session, isLoading, isError };
}
