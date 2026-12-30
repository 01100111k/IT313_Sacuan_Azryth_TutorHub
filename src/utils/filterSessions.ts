import type { Category, TutorSession } from "../types/tutoring";

export type CategoryFilter = Category | "All";

export function filterSessions(
  sessions: TutorSession[],
  search: string,
  category: CategoryFilter
): TutorSession[] {
  const query = search.trim().toLowerCase();

  return sessions.filter((session) => {
    const matchesSearch =
      session.subject.toLowerCase().includes(query) ||
      session.tutor.toLowerCase().includes(query);

    const matchesCategory =
      category === "All" || session.category === category;

    return matchesSearch && matchesCategory;
  });
}