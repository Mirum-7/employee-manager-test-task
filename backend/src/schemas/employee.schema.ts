import { z } from "zod";

function requiredField(message: string) {
  return z.string(message).trim().min(1, message);
}

const departmentIdError = "Укажите корректный идентификатор отдела";
const departmentIdSchema = z.int32(departmentIdError).positive(departmentIdError);

export const employeeFiltersSchema = z.object({
  search: z.string("Поисковый запрос должен быть строкой").optional(),
  departmentId: z.string(departmentIdError).regex(/^\d+$/, departmentIdError)
    .transform(Number).pipe(departmentIdSchema).optional(),
});

export const createEmployeeSchema = z.object({
  lastName: requiredField("Введите фамилию"),
  firstName: requiredField("Введите имя"),
  patronymic: z.string("Отчество должно быть строкой").trim().nullish()
    .transform((value) => value || null),
  position: requiredField("Введите должность"),
  departmentId: departmentIdSchema,
}, { error: "Укажите данные сотрудника" });

export type EmployeeFilters = z.infer<typeof employeeFiltersSchema>;
export type CreateEmployeeInput = z.infer<typeof createEmployeeSchema>;
