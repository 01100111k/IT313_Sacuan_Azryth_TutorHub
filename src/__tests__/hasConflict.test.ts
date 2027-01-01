import { makeSession } from "@/testUtils/makeSession";
import { hasConflict } from "@/utils/hasConflict";

const booked = makeSession({
  id: 1,
  day: "Mon",
  start_time: "13:00",
  end_time: "14:30",
});

describe("hasConflict", () => {
  it("returns the booked session when the times overlap", () => {
    const candidate = makeSession({
      id: 2,
      start_time: "14:00",
      end_time: "15:00",
    });

    expect(hasConflict(candidate, [booked])).toBe(booked);
  });

  it("finds a conflict when one session is inside the other", () => {
    const candidate = makeSession({
      id: 2,
      start_time: "13:15",
      end_time: "13:45",
    });

    expect(hasConflict(candidate, [booked])).toBe(booked);
  });

  it("allows sessions that only touch", () => {
    const after = makeSession({
      id: 2,
      start_time: "14:30",
      end_time: "16:00",
    });
    const before = makeSession({
      id: 3,
      start_time: "11:30",
      end_time: "13:00",
    });

    expect(hasConflict(after, [booked])).toBeNull();
    expect(hasConflict(before, [booked])).toBeNull();
  });

  it("allows the same time on a different day", () => {
    const candidate = makeSession({ ...booked, id: 2, day: "Tue" });

    expect(hasConflict(candidate, [booked])).toBeNull();
  });

  it("returns null when nothing is booked", () => {
    expect(hasConflict(booked, [])).toBeNull();
  });

  it("returns the first conflict and ignores the session itself", () => {
    const candidate = makeSession({ ...booked, id: 2 });
    const later = makeSession({ ...booked, id: 3 });

    expect(hasConflict(candidate, [candidate, booked, later])).toBe(booked);
  });
});
