import { Prisma } from "@/generated/prisma/client";
import * as employeeModel from "@/models/employee.model";
import type { CreateEmployeeInput, EmployeeFilters } from "@/schemas/employee.schema";

export async function createEmployee(data: CreateEmployeeInput) {
  try {
    return await employeeModel.createEmployee(data);
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2003") {
      return null;
    }

    throw error;
  }
}

export async function getEmployees({ search, departmentId }: EmployeeFilters = {}) {
  const employees = await employeeModel.findEmployees(departmentId);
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
