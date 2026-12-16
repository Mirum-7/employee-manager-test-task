import { prisma } from "@/database/prisma";
import type { Prisma } from "@/generated/prisma/client";
import type { CreateEmployeeInput } from "@/schemas/employee.schema";

const employeeSelect = {
  id: true,
  lastName: true,
  firstName: true,
  patronymic: true,
  position: true,
  department: { select: { id: true, name: true } },
} satisfies Prisma.EmployeeSelect;

export function createEmployee(data: CreateEmployeeInput) {
  return prisma.employee.create({ data, select: employeeSelect });
}

export function findEmployees(departmentId?: number) {
  return prisma.employee.findMany({
    select: employeeSelect,
    where: { departmentId },
    orderBy: { id: "asc" },
  });
}
