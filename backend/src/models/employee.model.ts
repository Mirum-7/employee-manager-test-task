import { prisma } from "@/database/prisma";
import { Prisma, type Employee } from "@/generated/prisma/client";
import type { CreateEmployeeInput, EmployeeFilters } from "@/schemas/employee.schema";

const employeeSelect = {
  id: true,
  lastName: true,
  firstName: true,
  patronymic: true,
  position: true,
  department: { select: { id: true, name: true } },
} satisfies Prisma.EmployeeSelect;

export async function createEmployee(data: CreateEmployeeInput) {
  try {
    return await prisma.employee.create({ data, select: employeeSelect });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2003") {
      return null;
    }

    throw error;
  }
}

function matchesName(
  { lastName, firstName, patronymic }: Pick<Employee, "lastName" | "firstName" | "patronymic">,
  words: string[],
) {
  const fullName = [lastName, firstName, patronymic].join(" ").toLowerCase();
  return words.every((word) => fullName.includes(word));
}

export async function findEmployees({ search, departmentId }: EmployeeFilters) {
  const employees = await prisma.employee.findMany({
    select: employeeSelect,
    where: { departmentId },
    orderBy: { id: "asc" },
  });
  const query = search?.trim().toLowerCase();

  if (!query) {
    return employees;
  }

  const words = query.split(/\s+/);
  return employees.filter((employee) => matchesName(employee, words));
}
