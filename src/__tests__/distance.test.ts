import { distanceM } from "@/utils/distance";

describe("distanceM", () => {
  const room = { lat: 8.4542, lng: 124.6319 };

  it("is zero for the same point", () => {
    expect(distanceM(room, room)).toBe(0);
  });

  it("matches the known length of one degree of latitude", () => {
    const distance = distanceM({ lat: 0, lng: 0 }, { lat: 1, lng: 0 });

    expect(Math.round(distance)).toBe(111195);
  });

  it("gives the same distance in both directions", () => {
    const other = { lat: 8.4549, lng: 124.6325 };

    expect(distanceM(room, other)).toBeCloseTo(distanceM(other, room), 6);
  });
});
