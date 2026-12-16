import type { FC } from "react";
import { DepartmentSelect } from "@/entities/department";

interface DepartmentFilterProps {
  value: number | undefined;
  onChange: (value: number | undefined) => void;
}

export const DepartmentFilter: FC<DepartmentFilterProps> = ({ value, onChange }) => {
  return <DepartmentSelect value={value} onChange={onChange} emptyLabel="Все отделы" />;
};
