export function formatDistance(meters: number): string {
  const rounded = Math.round(meters);

  return rounded < 1000
    ? `${rounded} m away`
    : `${(meters / 1000).toFixed(1)} km away`;
}
