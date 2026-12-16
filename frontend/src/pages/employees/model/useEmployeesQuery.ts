import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { debounce } from "@/shared/lib";
import { getEmployees } from "../api";

export function useEmployeesQuery(input: string) {
  const [search, setSearch] = useState("");
  const [debouncedSearch] = useState(() => debounce(setSearch, 300));
  const value = input.trim();

  useEffect(() => {
    if (value === search) {
      return;
    }

    debouncedSearch(value);
    return debouncedSearch.cancel;
  }, [value, search, debouncedSearch]);

  const query = useQuery({
    queryKey: ["employees", search],
    queryFn: ({ signal }) => getEmployees(search, signal),
    placeholderData: keepPreviousData,
    meta: { requiresAuth: true },
  });

  return { query, search };
}
