import { privateApiClient } from "@/shared/api";
import type { Department } from "../model";

export async function getDepartments(signal: AbortSignal) {
  const { data } = await privateApiClient.get<{ departments: Department[] }>("/departments", { signal });

  return data.departments;
}
