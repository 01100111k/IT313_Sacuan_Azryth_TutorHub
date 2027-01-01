import { StatusBar } from "expo-status-bar";
import ErrorBoundary from "@/components/ErrorBoundary";
import RootNavigator from "@/navigation/RootNavigator";

export default function App() {
  return (
    <ErrorBoundary>
      <RootNavigator />
      <StatusBar style="auto" />
    </ErrorBoundary>
  );
}