import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // One retry, so the error view appears quickly when offline.
      retry: 1,
    },
  },
});
