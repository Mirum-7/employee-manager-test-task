import { lazy, Suspense, useState, type FC } from "react";
import { Header } from "@/widgets/header";
import { Button, Card, Input } from "@/shared/ui";
import { useEmployeesQuery } from "../model";
import styles from "./EmployeesPage.module.css";

const EmployeesTable = lazy(async () => {
  const { EmployeesTable } = await import("./EmployeesTable");
  return { default: EmployeesTable };
});

export const EmployeesPage: FC = () => {
  const [input, setInput] = useState("");
  const { query, search } = useEmployeesQuery(input);
  const { data: employees, isError, isFetching, refetch } = query;

  return (
    <>
      <Header />
      <main className={styles.main}>
        <h1 className={styles.title}>
          Сотрудники
          {employees && <span className={styles.count} aria-live="polite">{employees.length}</span>}
        </h1>

        <div className={styles.placeholder}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <circle cx="9" cy="7" r="4" />
            <path d="M2 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2M19 8v6m-3-3h6" />
          </svg>
          Добавление сотрудника
        </div>

        <Card className={styles.card}>
          <div className={styles.filters}>
            <label className={styles.search}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <circle cx="10" cy="10" r="7" />
                <path d="m15 15 6 6" />
              </svg>
              <Input
                type="search"
                className={styles.input}
                aria-label="Поиск по ФИО"
                placeholder="Поиск по ФИО"
                value={input}
                onChange={(event) => setInput(event.target.value)}
              />
            </label>
            <select className={styles.select} aria-label="Отдел" disabled>
              <option>Все отделы</option>
            </select>
          </div>

          <div aria-busy={isFetching}>
            {isError ? (
              <div className={styles.message} role="alert">
                Не удалось загрузить сотрудников.
                <Button type="button" onClick={() => refetch()}>Повторить</Button>
              </div>
            ) : !employees ? (
              <p className={styles.message} role="status">Загрузка сотрудников…</p>
            ) : employees.length === 0 ? (
              <div className={styles.message} role="status">
                {search ? "Сотрудники не найдены" : "Сотрудников пока нет"}
                {search && (
                  <Button type="button" onClick={() => setInput("")}>Очистить поиск</Button>
                )}
              </div>
            ) : (
              <Suspense fallback={<p className={styles.message} role="status">Загрузка таблицы…</p>}>
                <EmployeesTable employees={employees} />
              </Suspense>
            )}
          </div>
        </Card>
      </main>
    </>
  );
};
