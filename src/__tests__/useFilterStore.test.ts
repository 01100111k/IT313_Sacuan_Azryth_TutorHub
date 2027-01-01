import AsyncStorage from "@react-native-async-storage/async-storage";

import { useFilterStore } from "@/store/useFilterStore";

it("restores the saved search and category", async () => {
  await AsyncStorage.setItem(
    "tutorhub:filter:v1",
    JSON.stringify({
      state: { search: "calc", category: "Math" },
      version: 0,
    })
  );

  await useFilterStore.persist.rehydrate();

  expect(useFilterStore.getState().search).toBe("calc");
  expect(useFilterStore.getState().category).toBe("Math");

  useFilterStore.getState().clear();

  expect(useFilterStore.getState().search).toBe("");
  expect(useFilterStore.getState().category).toBe("All");
});
