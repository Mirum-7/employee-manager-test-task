import type { FC } from "react";
import { BrowserRouter, Navigate, Outlet, Route, Routes } from "react-router";
import { EmployeesPage } from "@/pages/employees";
import { LoginPage } from "@/pages/login";
import { NotFoundPage } from "@/pages/not-found";
import { RegisterPage } from "@/pages/register";
import { routes } from "@/shared/config";
import { Guest } from "./Guest";
import { Private } from "./Private";

export const AppRouter: FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path={routes.root}
          element={<Navigate to={routes.employees} replace />}
        />
        <Route
          element={
            <Guest>
              <Outlet />
            </Guest>
          }
        >
          <Route path={routes.login} element={<LoginPage />} />
          <Route path={routes.register} element={<RegisterPage />} />
        </Route>
        <Route
          path={routes.employees}
          element={
            <Private>
              <EmployeesPage />
            </Private>
          }
        />
        <Route path={routes.notFound} element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
};
