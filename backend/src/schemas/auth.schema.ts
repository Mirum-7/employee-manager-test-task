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
    .refine((value) => [...value].length >= 10, "Пароль должен содержать минимум 10 символов")
    .refine((value) => [...value].length <= 128, "Пароль должен содержать максимум 128 символов")
    .regex(/\p{Lu}/u, "Пароль должен содержать хотя бы одну заглавную букву")
    .regex(/\p{Ll}/u, "Пароль должен содержать хотя бы одну строчную букву")
    .regex(/[0-9]/, "Пароль должен содержать хотя бы одну цифру")
    .regex(/[\p{P}\p{S}]/u, "Пароль должен содержать хотя бы один специальный символ"),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
