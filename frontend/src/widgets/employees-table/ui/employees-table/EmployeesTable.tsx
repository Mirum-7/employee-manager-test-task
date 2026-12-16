import { lazy, Suspense, type FC } from "react";
import { DepartmentFilter } from "@/features/department-filter";
import { EmployeeNameFilter } from "@/features/employee-name-filter";
import { Button, Card } from "@/shared/ui";
import { useEmployeesTable } from "../../model";
import styles from "./EmployeesTable.module.css";

const EmployeesTableContent = lazy(async () => {
  const { EmployeesTableContent } = await import("../employees-table-content");
  return { default: EmployeesTableContent };
});

export const EmployeesTable: FC = () => {
  const table = useEmployeesTable();

  return (
    <Card className={styles.card}>
      <div className={styles.filters}>
        <EmployeeNameFilter value={table.input} onChange={table.setInput} />
        <DepartmentFilter value={table.departmentId} onChange={table.setDepartmentId} />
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
            {table.hasFilters ? "Сотрудники не найдены" : "Сотрудников пока нет"}
            {table.hasFilters && (
              <Button type="button" onClick={table.resetFilters}>Сбросить фильтры</Button>
            )}
          </div>
        )}
        {table.employees && table.employees.length > 0 && (
          <Suspense fallback={<p className={styles.message} role="status">Загрузка таблицы…</p>}>
            <EmployeesTableContent employees={table.employees} />
          </Suspense>
        )}
      </div>
    </Card>
  );
};
