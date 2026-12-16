import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  DATABASE_URL: z.string().trim().regex(/^file:.+/),
  JWT_SECRET: z.base64().transform((value) => Buffer.from(value, "base64"))
    .refine((key) => key.length === 32),
});

const result = envSchema.safeParse(process.env);

if (!result.success) {
  const fields = result.error.issues.map((issue) => issue.path.join("."));
  throw new Error(`Проверьте переменные окружения: ${fields.join(", ")}`);
}

export const env = result.data;
