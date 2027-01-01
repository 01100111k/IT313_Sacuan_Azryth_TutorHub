import { create } from "zustand";

import type { CategoryFilter } from "@/utils/filterSessions";

type FilterState = {
  search: string;
  category: CategoryFilter;
  setSearch: (search: string) => void;
  setCategory: (category: CategoryFilter) => void;
  clear: () => void;
};

export const useFilterStore = create<FilterState>()((set) => ({
  search: "",
  category: "All",
  setSearch: (search) => set({ search }),
  setCategory: (category) => set({ category }),
  clear: () => set({ search: "", category: "All" }),
}));
