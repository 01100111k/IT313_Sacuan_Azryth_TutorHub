import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

import { bookingsKey } from "@/hooks/useBookings";
import { saveCheckIn } from "@/services/bookingsApi";
import { getPosition } from "@/services/device";
import type { PositionResult } from "@/services/device";
import type { TutorSession } from "@/types/tutoring";
import { distanceM } from "@/utils/distance";
import { showPermissionAlert } from "@/utils/showPermissionAlert";

export const CHECK_IN_RADIUS_M = 200;

export function useCheckIn() {
  const queryClient = useQueryClient();
  const [message, setMessage] = useState<string | null>(null);
  const [isLocating, setIsLocating] = useState(false);

  const save = useMutation({
    mutationFn: saveCheckIn,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: bookingsKey }),
    onError: () =>
      setMessage("Could not save your check-in. Try again."),
  });

  async function locate(): Promise<PositionResult | null> {
    setIsLocating(true);

    try {
      return await getPosition();
    } catch {
      return null;
    } finally {
      setIsLocating(false);
    }
  }

  async function checkIn(session: TutorSession, bookingId: number) {
    setMessage(null);

    const result = await locate();

    if (!result) {
      setMessage("Could not find your location. Turn on GPS and try again.");
      return;
    }

    if (result.status !== "success") {
      setMessage("Check-in needs your location.");
      showPermissionAlert(
        result.status,
        "Location permission needed",
        "TutorHub checks that you are near the room."
      );
      return;
    }

    const distance = distanceM(result.position, session);

    if (distance > CHECK_IN_RADIUS_M) {
      setMessage(
        `You are ${Math.ceil(distance)} m away. Move within ${CHECK_IN_RADIUS_M} m to check in.`
      );
      return;
    }

    save.mutate(bookingId);
  }

  return { message, isPending: isLocating || save.isPending, checkIn };
}
