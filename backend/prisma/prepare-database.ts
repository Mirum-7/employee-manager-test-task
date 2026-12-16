import { mkdir } from "node:fs/promises";
import { dirname } from "node:path";
import { env } from "@/config/env";
import { prisma } from "@/database/prisma";

const databasePath = env.DATABASE_URL.slice("file:".length);
await mkdir(dirname(databasePath), { recursive: true });

try {
  await prisma.$connect();
} finally {
  await prisma.$disconnect();
}
