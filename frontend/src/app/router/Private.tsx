import type { FC, PropsWithChildren } from "react";
import { Navigate } from "react-router";
import { useAuth } from "@/shared/auth";
import { routes } from "@/shared/config";

export const Private: FC<PropsWithChildren> = ({ children }) => {
  const { isAuth, isLoading } = useAuth();

  if (isLoading) {
    return null;
  }

  if (!isAuth) {
    return <Navigate to={routes.login} replace />;
  }

  return children;
};
