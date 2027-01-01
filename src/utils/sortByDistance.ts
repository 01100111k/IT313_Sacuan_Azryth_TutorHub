import type { TutorSession } from "@/types/tutoring";
import { distanceM } from "@/utils/distance";
import type { Coordinates } from "@/utils/distance";

export function sortByDistance(
  sessions: TutorSession[],
  position: Coordinates
): TutorSession[] {
  // Copy first, because sort changes the array it is called on.
  return [...sessions].sort(
    (a, b) => distanceM(position, a) - distanceM(position, b)
  );
}
