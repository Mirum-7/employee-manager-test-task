import type { Employee } from "@/generated/prisma/client";
import { findEmployees } from "@/models/employee.model";
import type { EmployeeFilters } from "@/schemas/employee.schema";

export async function getEmployees({ search, department }: EmployeeFilters = {}): Promise<Employee[]> {
  const employees = await findEmployees(department?.trim() || undefined);
  const query = search?.trim().toLowerCase();

  if (!query) {
    return employees;
  }

  const words = query.split(/\s+/);

  return employees.filter(({ lastName, firstName, patronymic }) => {
    const fullName = [lastName, firstName, patronymic].join(" ").toLowerCase();
    return words.every((word) => fullName.includes(word));
  });
}
