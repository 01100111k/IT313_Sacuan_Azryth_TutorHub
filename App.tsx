import { StatusBar } from "expo-status-bar";
import SessionsScreen from "./src/screens/SessionsScreen";

export default function App() {
  return (
    <>
      <SessionsScreen />
      <StatusBar style="dark" />
    </>
  );
}