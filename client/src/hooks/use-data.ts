import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { z } from "zod";

// Filter parameters type based on the API input schema
export type DataFilters = z.infer<NonNullable<typeof api.data.list.input>>;

export function useDataPoints(filters: DataFilters) {
  // Convert filters to URLSearchParams compatible object
  const queryParams = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      queryParams.append(key, String(value));
    }
  });

  const queryString = queryParams.toString();
  const queryKey = [api.data.list.path, queryString];

  return useQuery({
    queryKey,
    queryFn: async () => {
      const url = `${api.data.list.path}?${queryString}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch data points");
      return api.data.list.responses[200].parse(await res.json());
    },
    // Keep previous data while fetching new filter results for smoother transitions
    placeholderData: (previousData) => previousData,
  });
}

export function useFilterOptions() {
  return useQuery({
    queryKey: [api.data.filterOptions.path],
    queryFn: async () => {
      const res = await fetch(api.data.filterOptions.path);
      if (!res.ok) throw new Error("Failed to fetch filter options");
      return api.data.filterOptions.responses[200].parse(await res.json());
    },
    staleTime: 1000 * 60 * 60, // Options rarely change, cache for 1 hour
  });
}
