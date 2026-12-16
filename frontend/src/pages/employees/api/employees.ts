import { apiClient } from "@/shared/api";

export interface Employee {
  id: number;
  lastName: string;
  firstName: string;
  patronymic: string | null;
  position: string;
  department: string;
}

export async function getEmployees(search: string, signal: AbortSignal) {
  const { data } = await apiClient.get<{ employees: Employee[] }>("/employees", {
    params: { search: search || undefined },
    signal,
  });

  return data.employees;
}
