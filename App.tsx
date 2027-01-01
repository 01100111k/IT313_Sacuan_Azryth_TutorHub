import { QueryClientProvider } from "@tanstack/react-query";
import { StatusBar } from "expo-status-bar";
import ErrorBoundary from "@/components/ErrorBoundary";
import RootNavigator from "@/navigation/RootNavigator";
import { queryClient } from "@/services/queryClient";

export default function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <RootNavigator />
        <StatusBar style="auto" />
      </QueryClientProvider>
    </ErrorBoundary>
  );
}