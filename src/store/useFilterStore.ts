import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { CategoryFilter } from "@/utils/filterSessions";

type FilterState = {
  search: string;
  category: CategoryFilter;
  setSearch: (search: string) => void;
  setCategory: (category: CategoryFilter) => void;
  clear: () => void;
};

export const useFilterStore = create<FilterState>()(
  persist(
    (set) => ({
      search: "",
      category: "All",
      setSearch: (search) => set({ search }),
      setCategory: (category) => set({ category }),
      clear: () => set({ search: "", category: "All" }),
    }),
    {
      name: "tutorhub:filter:v1",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
