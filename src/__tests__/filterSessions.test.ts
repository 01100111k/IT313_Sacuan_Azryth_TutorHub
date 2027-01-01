import { makeSession } from "@/testUtils/makeSession";
import { filterSessions } from "@/utils/filterSessions";

const dataStructures = makeSession({ id: 1 });
const calculus = makeSession({
  id: 2,
  subject: "Calculus 1",
  tutor: "Miguel Santos, BSCE 3",
  category: "Math",
});
const sessions = [dataStructures, calculus];

describe("filterSessions", () => {
  it("returns every session when there is no filter", () => {
    expect(filterSessions(sessions, "", "All")).toEqual(sessions);
  });

  it("searches the subject without regard to letter case", () => {
    expect(filterSessions(sessions, "  CALC ", "All")).toEqual([calculus]);
  });

  it("searches the tutor name", () => {
    expect(filterSessions(sessions, "ana cruz", "All")).toEqual([
      dataStructures,
    ]);
  });

  it("combines the search and the category", () => {
    expect(filterSessions(sessions, "", "Math")).toEqual([calculus]);
    expect(filterSessions(sessions, "calculus", "Programming")).toEqual([]);
  });
});
