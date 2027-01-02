import { useMutation, useQueryClient } from "@tanstack/react-query";

import { bookingsKey } from "@/hooks/useBookings";
import { createBooking } from "@/services/bookingsApi";

export function useBookSession() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createBooking,
    // Reload the bookings, so the badge, cards and My Bookings all update.
    onSettled: () =>
      queryClient.invalidateQueries({ queryKey: bookingsKey }),
  });
}
