import type { Session } from "@supabase/supabase-js";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  act,
  fireEvent,
  render,
  screen,
} from "@testing-library/react-native";

import { AuthProvider } from "@/context/AuthContext";
import RootNavigator from "@/navigation/RootNavigator";
import { onSessionChange } from "@/services/authApi";
import {
  createBooking,
  fetchBookings,
  saveCheckIn,
} from "@/services/bookingsApi";
import { getPosition } from "@/services/device";
import { fetchSessions } from "@/services/sessionsApi";
import { makeBooking } from "@/testUtils/makeBooking";
import { makeSession } from "@/testUtils/makeSession";

jest.mock("@/services/authApi", () => ({
  onSessionChange: jest.fn(),
  signIn: jest.fn(),
  signOut: jest.fn(),
  signUp: jest.fn(),
}));
jest.mock("@/services/sessionsApi", () => ({ fetchSessions: jest.fn() }));
jest.mock("@/services/bookingsApi", () => ({
  createBooking: jest.fn(),
  deleteBooking: jest.fn(),
  fetchBookings: jest.fn(),
  saveCheckIn: jest.fn(),
}));
jest.mock("@/services/device", () => ({ getPosition: jest.fn() }));
jest.mock("@/services/reminders", () => ({
  cancelAllReminders: jest.fn(),
  cancelReminder: jest.fn(),
  isReminderSet: jest.fn().mockResolvedValue(false),
  onReminderReceived: jest.fn(() => () => undefined),
  scheduleReminder: jest.fn(),
}));

const signedIn = {
  user: { id: "user-1", email: "ana@example.com" },
} as Session;

let changeSession: (session: Session | null) => void;

beforeEach(async () => {
  jest.mocked(onSessionChange).mockImplementation((listener) => {
    changeSession = listener;
    return () => undefined;
  });
  jest.mocked(fetchSessions).mockResolvedValue([makeSession({ id: 1 })]);
  jest.mocked(fetchBookings).mockResolvedValue([]);
  jest.mocked(createBooking).mockReset();

  await render(
    <QueryClientProvider
      client={
        new QueryClient({
          defaultOptions: {
            queries: { retry: false, gcTime: Infinity },
            mutations: { gcTime: Infinity },
          },
        })
      }
    >
      <AuthProvider>
        <RootNavigator />
      </AuthProvider>
    </QueryClientProvider>
  );
});

async function setSession(session: Session | null) {
  await act(async () => changeSession(session));
}

it("shows Splash, then follows the session", async () => {
  expect(screen.getByLabelText("TutorHub is loading")).toBeTruthy();

  await setSession(null);
  expect(await screen.findByText("Log in")).toBeTruthy();

  await setSession(signedIn);
  expect(await screen.findByText("Data Structures")).toBeTruthy();

  await setSession(null);
  expect(await screen.findByText("Log in")).toBeTruthy();
});

async function submitBooking() {
  await setSession(signedIn);
  await fireEvent.press(await screen.findByText("Data Structures"));
  await fireEvent.press(await screen.findByText("Book this session"));
  await fireEvent.changeText(
    await screen.findByPlaceholderText("10-digit student ID"),
    "2023301234"
  );
  await fireEvent.changeText(
    screen.getByPlaceholderText("For example, linked list exercises"),
    "Linked lists"
  );
  await fireEvent.press(screen.getByText("Book session"));
}

it("books a session and updates the details screen", async () => {
  jest.mocked(createBooking).mockImplementation(async () => {
    jest.mocked(fetchBookings).mockResolvedValue([makeBooking()]);
  });

  await submitBooking();

  expect(await screen.findByText("You booked this session.")).toBeTruthy();
  expect(jest.mocked(createBooking).mock.calls[0][0]).toEqual({
    session_id: 1,
    student_id: "2023301234",
    topic: "Linked lists",
  });
});

it("shows a friendly message for a second booking", async () => {
  jest.mocked(createBooking).mockRejectedValue({ code: "23505" });

  await submitBooking();

  expect(
    await screen.findByText("You already booked this session.")
  ).toBeTruthy();
});

it("refuses a check-in far away and saves one near the room", async () => {
  jest.mocked(fetchBookings).mockResolvedValue([makeBooking()]);
  jest.mocked(saveCheckIn).mockImplementation(async () => {
    jest
      .mocked(fetchBookings)
      .mockResolvedValue([makeBooking({ checked_in: true })]);
  });
  jest.mocked(getPosition).mockResolvedValueOnce({
    status: "success",
    position: { lat: 8.4642, lng: 124.6319 },
  });

  await setSession(signedIn);
  await fireEvent.press(await screen.findByText("Data Structures"));
  await fireEvent.press(await screen.findByText("Check in"));

  expect(await screen.findByText(/You are 1112 m away/)).toBeTruthy();
  expect(saveCheckIn).not.toHaveBeenCalled();

  jest.mocked(getPosition).mockResolvedValueOnce({
    status: "success",
    position: { lat: 8.4543, lng: 124.6319 },
  });
  await fireEvent.press(screen.getByText("Check in"));

  expect(await screen.findByText("Checked in")).toBeTruthy();
});

it("warns about a conflict on the list and the form", async () => {
  jest.mocked(fetchSessions).mockResolvedValue([
    makeSession({ id: 1 }),
    makeSession({
      id: 2,
      subject: "Calculus 1",
      start_time: "15:30",
      end_time: "17:00",
    }),
    makeSession({ id: 3, subject: "Web Development", day: "Tue" }),
  ]);
  jest.mocked(fetchBookings).mockResolvedValue([makeBooking()]);

  await setSession(signedIn);
  expect(await screen.findAllByText("Conflict")).toHaveLength(1);

  await fireEvent.press(screen.getByText("Calculus 1"));
  await fireEvent.press(await screen.findByText("Book this session"));

  expect(
    await screen.findByText(
      "You already booked Data Structures on Mon 15:00 – 16:30."
    )
  ).toBeTruthy();
  expect(screen.getByText("Book anyway")).toBeTruthy();
});
