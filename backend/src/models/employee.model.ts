import { prisma } from "@/database/prisma";
import { Prisma, type Employee } from "@/generated/prisma/client";

export function createEmployee(data: Prisma.EmployeeCreateInput): Promise<Employee> {
  return prisma.employee.create({ data });
}

export function findEmployeeById(id: number): Promise<Employee | null> {
  return prisma.employee.findUnique({ where: { id } });
}

export function findEmployees(department?: string): Promise<Employee[]> {
  return prisma.employee.findMany({
    where: { department },
    orderBy: { id: "asc" },
  });
}

export async function deleteEmployee(id: number): Promise<Employee | null> {
  try {
    return await prisma.employee.delete({ where: { id } });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
      return null;
    }

    throw error;
  }
}
