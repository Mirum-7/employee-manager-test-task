import { z } from "zod";

export const createEmployeeSchema = z.object({
  lastName: z.string().trim().min(1, "Введите фамилию"),
  firstName: z.string().trim().min(1, "Введите имя"),
  patronymic: z.string().trim().transform((value) => value || null),
  position: z.string().trim().min(1, "Введите должность"),
  departmentId: z.number().nullable().pipe(z.int32("Выберите отдел").positive("Выберите отдел")),
});

export type CreateEmployeeFormValues = z.input<typeof createEmployeeSchema>;
