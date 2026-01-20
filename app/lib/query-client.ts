import { QueryClient } from "@tanstack/react-query";

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // we can set staleTime for individual queries when we call useQuery
        staleTime: 30000, // 30 seconds
        gcTime: 35000, // 35 seconds (formerly cacheTime)
        refetchOnWindowFocus: false,
      },
    },
  });
}
