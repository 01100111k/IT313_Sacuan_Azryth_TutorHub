import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import {
  fireEvent,
  render,
  screen,
} from "@testing-library/react-native";

import type { MainTabParamList } from "@/navigation/types";
import SessionsScreen from "@/screens/SessionsScreen";
import { fetchBookings } from "@/services/bookingsApi";
import { fetchSessions } from "@/services/sessionsApi";
import { useFilterStore } from "@/store/useFilterStore";
import { makeBooking } from "@/testUtils/makeBooking";
import { makeSession } from "@/testUtils/makeSession";

jest.mock("@/services/sessionsApi", () => ({ fetchSessions: jest.fn() }));
jest.mock("@/services/bookingsApi", () => ({ fetchBookings: jest.fn() }));
jest.mock("@/context/AuthContext", () => ({
  useAuth: () => ({ session: { user: { id: "user-1" } }, loading: false }),
}));

const mockFetchSessions = jest.mocked(fetchSessions);
const Tab = createBottomTabNavigator<MainTabParamList>();

function renderScreen() {
  // A new client for each test, so no test sees another test's cache.
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: Infinity } },
  });

  return render(
    <QueryClientProvider client={client}>
      <NavigationContainer>
        <Tab.Navigator screenOptions={{ headerShown: false }}>
          <Tab.Screen name="Sessions" component={SessionsScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </QueryClientProvider>
  );
}

describe("SessionsScreen", () => {
  beforeEach(() => {
    mockFetchSessions.mockReset();
    jest.mocked(fetchBookings).mockResolvedValue([]);
    useFilterStore.getState().clear();
  });

  it("shows the sessions from the service and filters them", async () => {
    mockFetchSessions.mockResolvedValue([
      makeSession({ id: 1 }),
      makeSession({ id: 2, subject: "Calculus 1", category: "Math" }),
    ]);

    await renderScreen();

    expect(await screen.findByText("Data Structures")).toBeTruthy();
    expect(screen.getByText("2 sessions available")).toBeTruthy();

    await fireEvent.changeText(
      screen.getByPlaceholderText("Search subject or tutor..."),
      "calc"
    );

    expect(screen.queryByText("Data Structures")).toBeNull();
    expect(screen.getByText("Calculus 1")).toBeTruthy();
  });

  it("marks only the booked session", async () => {
    mockFetchSessions.mockResolvedValue([
      makeSession({ id: 1 }),
      makeSession({ id: 2, subject: "Calculus 1" }),
    ]);
    jest
      .mocked(fetchBookings)
      .mockResolvedValue([makeBooking({ session_id: 2 })]);

    await renderScreen();

    expect(await screen.findAllByText("Booked")).toHaveLength(1);
  });

  it("shows an error when the service fails, then recovers with Retry", async () => {
    mockFetchSessions.mockRejectedValueOnce(new Error("Network down"));
    mockFetchSessions.mockResolvedValue([makeSession()]);

    await renderScreen();

    expect(
      await screen.findByText(/Could not load the sessions/)
    ).toBeTruthy();
    expect(screen.queryByText("No sessions match your search.")).toBeNull();

    await fireEvent.press(screen.getByText("Retry"));

    expect(await screen.findByText("Data Structures")).toBeTruthy();
    expect(screen.queryByText("Retry")).toBeNull();
  });
});
