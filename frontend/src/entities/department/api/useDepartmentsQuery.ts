import { useQuery } from "@tanstack/react-query";
import { getDepartments } from "./departments";

export function useDepartmentsQuery() {
  return useQuery({
    queryKey: ["departments"],
    queryFn: ({ signal }) => getDepartments(signal),
    meta: { requiresAuth: true },
  });
}
