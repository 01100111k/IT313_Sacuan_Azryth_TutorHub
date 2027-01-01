import { makeSession } from "@/testUtils/makeSession";
import { formatDistance } from "@/utils/formatDistance";
import { sortByDistance } from "@/utils/sortByDistance";

describe("sortByDistance", () => {
  it("puts the nearest session first and keeps the original order intact", () => {
    const far = makeSession({ id: 1, lat: 8.46 });
    const near = makeSession({ id: 2, lat: 8.4543 });
    const sessions = [far, near];

    const sorted = sortByDistance(sessions, { lat: 8.4542, lng: 124.6319 });

    expect(sorted).toEqual([near, far]);
    expect(sessions).toEqual([far, near]);
  });
});

describe("formatDistance", () => {
  it("uses meters below one kilometer and kilometers above", () => {
    expect(formatDistance(240.4)).toBe("240 m away");
    expect(formatDistance(999.6)).toBe("1.0 km away");
    expect(formatDistance(1540)).toBe("1.5 km away");
  });
});
