import { prisma } from "@/database/prisma";
import type { CreateEmployeeInput } from "@/schemas/employee.schema";

export function createEmployee(data: CreateEmployeeInput) {
  return prisma.employee.create({ data });
}

export function findEmployees(department?: string) {
  return prisma.employee.findMany({
    where: { department },
    orderBy: { id: "asc" },
  });
}
