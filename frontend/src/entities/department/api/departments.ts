import { apiClient } from "@/shared/api";
import type { Department } from "../model";

export async function getDepartments(signal: AbortSignal) {
  const { data } = await apiClient.get<{ departments: Department[] }>("/departments", { signal });

  return data.departments;
}
