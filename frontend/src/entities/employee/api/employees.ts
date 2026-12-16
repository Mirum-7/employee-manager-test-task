import { apiClient } from "@/shared/api";
import type { Employee, EmployeeFilters } from "../model";

export async function getEmployees(filters: EmployeeFilters, signal: AbortSignal) {
  const { data } = await apiClient.get<{ employees: Employee[] }>("/employees", {
    params: filters,
    signal,
  });

  return data.employees;
}
