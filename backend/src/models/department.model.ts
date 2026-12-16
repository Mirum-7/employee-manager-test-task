import { prisma } from "@/database/prisma";

export function findDepartments() {
  return prisma.department.findMany({
    orderBy: { name: "asc" },
  });
}
