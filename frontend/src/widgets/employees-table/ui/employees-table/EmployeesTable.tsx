import type { FC } from "react";
import { DepartmentFilter } from "@/features/department-filter";
import { EmployeeNameFilter } from "@/features/employee-name-filter";
import { Button, Card } from "@/shared/ui";
import { useEmployeeFilters, useEmployeesTable } from "../../model";
import { EmployeesTableContent } from "../employees-table-content";
import styles from "./EmployeesTable.module.css";

export const EmployeesTable: FC = () => {
  const filters = useEmployeeFilters();
  const table = useEmployeesTable(filters.params);

  return (
    <Card className={styles.card}>
      <div className={styles.filters}>
        <EmployeeNameFilter value={filters.input} onChange={filters.setInput} />
        <DepartmentFilter value={filters.departmentId} onChange={filters.setDepartmentId} />
      </div>

      {table.isPaused && (
        <p className={styles.status} role="status">
          {table.count === undefined
            ? "Ожидание подключения к сети…"
            : "Нет подключения к сети. Показаны сохранённые данные."}
        </p>
      )}
      {table.isUpdating && <p className={styles.status} role="status">Обновление сотрудников…</p>}
      {table.isLoading && <p className={styles.message} role="status">Загрузка сотрудников…</p>}

      <div aria-busy={table.isFetching}>
        {table.count !== undefined && (
          <p className={styles.count} aria-live="polite">
            Найдено сотрудников <span>{table.count}</span>
          </p>
        )}
        {table.isError && (
          <div className={styles.message} role="alert">
            Не удалось загрузить сотрудников.
            <Button type="button" aria-label="Повторить загрузку сотрудников" onClick={() => table.refetch()}>
              Повторить
            </Button>
          </div>
        )}
        {table.isEmpty && (
          <div className={styles.message} role="status">
            {filters.hasFilters ? "Сотрудники не найдены" : "Сотрудников пока нет"}
            {filters.hasFilters && (
              <Button type="button" onClick={filters.resetFilters}>Сбросить фильтры</Button>
            )}
          </div>
        )}
        {table.employees && table.employees.length > 0 && (
          <EmployeesTableContent employees={table.employees} />
        )}
      </div>
    </Card>
  );
};
