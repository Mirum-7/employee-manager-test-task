import type { FC, PropsWithChildren } from "react";
import { Navigate } from "react-router";
import { useAuth } from "@/shared/auth";
import { routes } from "@/shared/config";

export const Guest: FC<PropsWithChildren> = ({ children }) => {
  const { isAuth, isLoading } = useAuth();

  if (isLoading) {
    return null;
  }

  if (isAuth) {
    return <Navigate to={routes.employees} replace />;
  }

  return children;
};
