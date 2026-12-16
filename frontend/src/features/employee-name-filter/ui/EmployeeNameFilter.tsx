import type { FC } from "react";
import { SearchInput } from "@/shared/ui";

interface EmployeeNameFilterProps {
  value: string;
  onChange: (value: string) => void;
}

export const EmployeeNameFilter: FC<EmployeeNameFilterProps> = ({ value, onChange }) => {
  return (
    <SearchInput
      aria-label="Поиск по ФИО"
      placeholder="Поиск по ФИО"
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  );
};
