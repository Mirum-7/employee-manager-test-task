import { z } from "zod";

function requiredField(message: string) {
  return z.string(message).trim().min(1, message);
}

export const employeeFiltersSchema = z.object({
  search: z.string("Поисковый запрос должен быть строкой").optional(),
  department: z.string("Отдел должен быть строкой").optional(),
});

export const createEmployeeSchema = z.object({
  lastName: requiredField("Введите фамилию"),
  firstName: requiredField("Введите имя"),
  patronymic: z.string("Отчество должно быть строкой").trim().nullish()
    .transform((value) => value || null),
  position: requiredField("Введите должность"),
  department: requiredField("Введите отдел"),
}, { error: "Укажите данные сотрудника" });

export type EmployeeFilters = z.infer<typeof employeeFiltersSchema>;
export type CreateEmployeeInput = z.infer<typeof createEmployeeSchema>;
