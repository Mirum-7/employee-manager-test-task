import { createColumnHelper, flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table";
import type { FC } from "react";
import type { Employee } from "@/entities/employee";
import styles from "./EmployeesTableContent.module.css";

const column = createColumnHelper<Employee>();

const columns = [
  column.accessor(
    ({ lastName, firstName, patronymic }) => [lastName, firstName, patronymic].filter(Boolean).join(" "),
    { id: "fullName", header: "ФИО" },
  ),
  column.accessor("position", { header: "Должность" }),
  column.accessor("department.name", {
    header: "Отдел",
    cell: ({ getValue }) => <span className={styles.department}>{getValue()}</span>,
  }),
];

interface EmployeesTableContentProps {
  employees: Employee[];
}

export const EmployeesTableContent: FC<EmployeesTableContentProps> = ({ employees }) => {
  const table = useReactTable({
    data: employees,
    columns,
    getRowId: (employee) => String(employee.id),
    getCoreRowModel: getCoreRowModel(),
    manualFiltering: true,
  });

  return (
    <div className={styles.scroll}>
      <table className={styles.table} aria-label="Сотрудники">
        <thead>
          {table.getHeaderGroups().map((group) => (
            <tr key={group.id}>
              {group.headers.map((header) => (
                <th scope="col" key={header.id}>
                  {flexRender(header.column.columnDef.header, header.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
