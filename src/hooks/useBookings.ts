import { useQuery } from "@tanstack/react-query";

import { useAuth } from "@/context/AuthContext";
import { fetchBookings } from "@/services/bookingsApi";
import type { Booking } from "@/types/tutoring";

export const bookingsKey = ["bookings"] as const;

const STALE_TIME_MS = 60 * 1000;
const NO_BOOKINGS: Booking[] = [];

export function useBookings() {
  const { session } = useAuth();
  const userId = session?.user.id;

  const query = useQuery({
    // The user id keeps one account's cached bookings away from the next.
    queryKey: [...bookingsKey, userId],
    queryFn: fetchBookings,
    enabled: userId !== undefined,
    staleTime: STALE_TIME_MS,
  });

  return {
    bookings: query.data ?? NO_BOOKINGS,
    isLoading: query.isLoading,
    isRefetching: query.isRefetching,
    isError: query.isError,
    refetch: query.refetch,
  };
}
