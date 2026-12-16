import { z } from "zod";

export const emailSchema = z.string()
  .trim()
  .min(1, "Введите email")
  .toLowerCase()
  .pipe(z.email("Некорректный email"));
