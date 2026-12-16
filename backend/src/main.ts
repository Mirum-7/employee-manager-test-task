import { app } from "@/app";
import { prisma } from "@/database/prisma";

await prisma.$connect();
app.listen(3000);
