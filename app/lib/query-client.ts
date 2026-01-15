import { QueryClient } from "@tanstack/react-query";

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 30000, // 30 seconds
        gcTime: 60000, // 60 seconds (formerly cacheTime)
        refetchOnWindowFocus: false,
      },
    },
  });
}
