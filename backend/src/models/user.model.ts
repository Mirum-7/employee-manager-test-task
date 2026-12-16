import { prisma } from "@/database/prisma";
import { Prisma } from "@/generated/prisma/client";

export function findUserById(id: number) {
  return prisma.user.findUnique({
    where: { id },
    select: { id: true, email: true },
  });
}

export function findUserByEmail(email: string) {
  return prisma.user.findUnique({
    where: { email },
    select: { id: true, email: true, passwordHash: true },
  });
}

export async function createUser(email: string, passwordHash: string) {
  try {
    return await prisma.user.create({
      data: { email, passwordHash },
      select: { id: true, email: true },
    });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return null;
    }

    throw error;
  }
}
