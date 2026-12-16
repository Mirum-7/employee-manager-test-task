import { z } from "zod";
import { emailSchema } from "@/shared/lib";

const passwordSchema = z.string()
  .min(1, "Введите пароль")
  .refine((value) => [...value].length >= 10, "Используйте минимум 10 символов")
  .refine((value) => [...value].length <= 128, "Используйте максимум 128 символов")
  .regex(/\p{Lu}/u, "Добавьте заглавную букву")
  .regex(/\p{Ll}/u, "Добавьте строчную букву")
  .regex(/[0-9]/, "Добавьте цифру от 0 до 9")
  .regex(/[\p{P}\p{S}]/u, "Добавьте специальный символ");

export const registerSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  confirmPassword: z.string().min(1, "Повторите пароль"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Пароли не совпадают",
  path: ["confirmPassword"],
});

export type RegisterFormValues = z.infer<typeof registerSchema>;
