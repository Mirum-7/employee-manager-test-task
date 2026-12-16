import type { FC } from "react";
import { Controller } from "react-hook-form";
import { DepartmentSelect } from "@/entities/department";
import { UserPlusIcon } from "@/shared/assets/icons";
import { Button, Card, Input } from "@/shared/ui";
import { useCreateEmployeeForm } from "../model";
import styles from "./CreateEmployeeForm.module.css";

const fields = [
  { name: "lastName", label: "Фамилия", placeholder: "Иванов" },
  { name: "firstName", label: "Имя", placeholder: "Иван" },
  { name: "patronymic", label: "Отчество (необязательно)", placeholder: "Иванович" },
  { name: "position", label: "Должность", placeholder: "Аналитик" },
] as const;

export const CreateEmployeeForm: FC = () => {
  const { register, control, errors, onSubmit, isPending, isSuccess, resetMutation } = useCreateEmployeeForm();

  return (
    <Card className={styles.card}>
      <h2 className={styles.title}>
        <UserPlusIcon aria-hidden="true" />
        Новый сотрудник
      </h2>
      <form className={styles.form} onSubmit={onSubmit} onChange={isSuccess ? resetMutation : undefined} noValidate>
        {fields.map(({ name, label, placeholder }) => (
          <div className={styles.field} key={name}>
            <label htmlFor={name}>{label}</label>
            <Input
              id={name}
              placeholder={placeholder}
              required={name !== "patronymic"}
              readOnly={isPending}
              aria-invalid={Boolean(errors[name])}
              aria-describedby={errors[name] ? `${name}-error` : undefined}
              {...register(name)}
            />
            {errors[name] && <span id={`${name}-error`} role="alert">{errors[name].message}</span>}
          </div>
        ))}
        <div className={styles.field}>
          <label htmlFor="departmentId">Отдел</label>
          <Controller
            name="departmentId"
            control={control}
            render={({ field }) => (
              <DepartmentSelect
                {...field}
                id="departmentId"
                value={field.value ?? undefined}
                onChange={(value) => field.onChange(value ?? null)}
                emptyLabel="Выберите отдел"
                required
                disabled={isPending}
                aria-invalid={Boolean(errors.departmentId)}
                aria-describedby={errors.departmentId ? "department-error" : undefined}
              />
            )}
          />
          {errors.departmentId && <span id="department-error" role="alert">{errors.departmentId.message}</span>}
        </div>
        <Button type="submit" disabled={isPending}>
          {isPending ? "Добавляем…" : "Добавить сотрудника"}
        </Button>
      </form>
      {errors.root?.server && <p role="alert">{errors.root.server.message}</p>}
      {isSuccess && <p role="status">Сотрудник добавлен</p>}
    </Card>
  );
};
