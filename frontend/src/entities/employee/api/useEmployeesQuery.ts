import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type { EmployeeFilters } from "../model";
import { getEmployees } from "./employees";

export function useEmployeesQuery(filters: EmployeeFilters) {
  return useQuery({
    queryKey: ["employees", filters],
    queryFn: ({ signal }) => getEmployees(filters, signal),
    placeholderData: keepPreviousData,
    meta: { requiresAuth: true },
  });
}
