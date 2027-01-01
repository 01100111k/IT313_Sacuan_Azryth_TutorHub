import { useState } from "react";

import { getPosition } from "@/services/device";
import type { TutorSession } from "@/types/tutoring";
import { distanceM } from "@/utils/distance";
import { showPermissionAlert } from "@/utils/showPermissionAlert";

export const CHECK_IN_RADIUS_M = 200;

export function useCheckIn() {
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);

  async function checkIn(session: TutorSession) {
    setIsPending(true);
    setMessage(null);

    try {
      const result = await getPosition();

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

      // Once bookings exist, this is where checked_in is saved.
      setMessage("You are close enough to check in.");
    } catch {
      setMessage("Could not find your location. Turn on GPS and try again.");
    } finally {
      setIsPending(false);
    }
  }

  return { message, isPending, checkIn };
}
