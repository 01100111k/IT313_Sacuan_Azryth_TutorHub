import { renderHook } from "@testing-library/react-native";

import { useAuth } from "@/context/AuthContext";

jest.mock("@/services/authApi", () => ({ onSessionChange: jest.fn() }));

it("throws a clear error outside the provider", async () => {
  const log = jest.spyOn(console, "error").mockImplementation(() => {});

  await expect(async () => {
    await renderHook(() => useAuth());
  }).rejects.toThrow("useAuth must be used inside AuthProvider.");

  log.mockRestore();
});
