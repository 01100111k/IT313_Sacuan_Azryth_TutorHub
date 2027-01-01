import {
  fireEvent,
  render,
  screen,
} from "@testing-library/react-native";

import SessionCard from "@/components/SessionCard";
import { makeSession } from "@/testUtils/makeSession";

const session = makeSession({ id: 7 });

describe("SessionCard", () => {
  it("shows the session and hides the badge when it is not booked", async () => {
    await render(
      <SessionCard session={session} booked={false} onPress={jest.fn()} />
    );

    expect(screen.getByText("Data Structures")).toBeTruthy();
    expect(screen.getByText("Programming")).toBeTruthy();
    expect(screen.getByText("D")).toBeTruthy();
    expect(screen.queryByText("Booked")).toBeNull();
  });

  it("shows the badge when it is booked", async () => {
    await render(
      <SessionCard session={session} booked onPress={jest.fn()} />
    );

    expect(screen.getByText("Booked")).toBeTruthy();
  });

  it("calls onPress with the session id", async () => {
    const onPress = jest.fn();

    await render(
      <SessionCard session={session} booked={false} onPress={onPress} />
    );
    await fireEvent.press(screen.getByText("Data Structures"));

    expect(onPress).toHaveBeenCalledWith(7);
  });
});
