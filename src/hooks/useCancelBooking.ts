import { useMutation, useQueryClient } from "@tanstack/react-query";

import { bookingsKey } from "@/hooks/useBookings";
import { deleteBooking } from "@/services/bookingsApi";
import { cancelReminder } from "@/services/reminders";
import type { Booking } from "@/types/tutoring";

export function useCancelBooking() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (booking: Booking) => deleteBooking(booking.id),
    onSuccess: async (_data, booking) => {
      await cancelReminder(booking.session_id).catch(() => undefined);
    },
    onSettled: () =>
      queryClient.invalidateQueries({ queryKey: bookingsKey }),
  });
}
