import type { ComponentProps, FC } from "react";
import { Button, Select } from "@/shared/ui";
import { useDepartmentsQuery } from "../api";

interface DepartmentSelectProps extends Omit<ComponentProps<typeof Select>, "value" | "onChange" | "children" | "defaultValue" | "multiple"> {
  value: number | undefined;
  onChange: (value: number | undefined) => void;
  emptyLabel: string;
}

export const DepartmentSelect: FC<DepartmentSelectProps> = ({ value, onChange, emptyLabel, disabled, ...rest }) => {
  const { data: departments, isError, isPending, refetch } = useDepartmentsQuery();

  if (isError) {
    return (
      <div role="alert">
        Не удалось загрузить отделы.{" "}
        <Button type="button" aria-label="Повторить загрузку отделов" onClick={() => refetch()}>
          Повторить
        </Button>
      </div>
    );
  }

  return (
    <Select
      aria-label="Отдел"
      {...rest}
      disabled={disabled || !departments?.length}
      value={value ?? ""}
      onChange={(event) => onChange(event.target.value ? Number(event.target.value) : undefined)}
    >
      <option value="">
        {isPending ? "Загрузка отделов…" : departments.length ? emptyLabel : "Нет отделов"}
      </option>
      {departments?.map(({ id, name }) => (
        <option key={id} value={id}>{name}</option>
      ))}
    </Select>
  );
};
