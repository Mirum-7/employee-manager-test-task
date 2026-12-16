import { z } from "zod";

const emailSchema = z.string("Введите email")
  .trim()
  .toLowerCase()
  .pipe(z.email("Некорректный email"));

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string("Введите пароль").min(1, "Введите пароль"),
}, { error: "Укажите email и пароль" });

export const registerSchema = loginSchema.extend({
  password: z.string("Введите пароль")
    .min(15, "Пароль должен содержать минимум 15 символов")
    .max(128, "Пароль должен содержать максимум 128 символов"),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
