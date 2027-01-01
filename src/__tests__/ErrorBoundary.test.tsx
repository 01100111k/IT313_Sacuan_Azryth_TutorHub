import { Text } from "react-native";
import {
  fireEvent,
  render,
  screen,
} from "@testing-library/react-native";

import ErrorBoundary from "@/components/ErrorBoundary";

let shouldCrash = true;

function Screen() {
  if (shouldCrash) {
    throw new Error("Test crash");
  }

  return <Text>Recovered</Text>;
}

it("shows a fallback, then recovers with Try again", async () => {
  // React logs the caught error, which would clutter the test output.
  const log = jest.spyOn(console, "error").mockImplementation(() => {});

  await render(
    <ErrorBoundary>
      <Screen />
    </ErrorBoundary>
  );
  expect(screen.getByText("Something went wrong")).toBeTruthy();

  shouldCrash = false;
  await fireEvent.press(screen.getByText("Try again"));
  expect(screen.getByText("Recovered")).toBeTruthy();

  log.mockRestore();
});
