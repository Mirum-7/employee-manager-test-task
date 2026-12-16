import { apiClient } from "@/shared/api";
import type { CreateEmployeeInput, Employee, EmployeeFilters } from "../model";

export async function getEmployees(filters: EmployeeFilters, signal: AbortSignal) {
  const { data } = await apiClient.get<{ employees: Employee[] }>("/employees", {
    params: filters,
    signal,
  });

  return data.employees;
}

export async function createEmployee(input: CreateEmployeeInput) {
  const { data } = await apiClient.post<{ employee: Employee }>("/employees", input);
  return data.employee;
}
