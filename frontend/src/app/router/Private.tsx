import type { PropsWithChildren } from "react";
import { Navigate } from "react-router";
import { useAuth } from "@/shared/auth";
import { routes } from "@/shared/config";

export function Private({ children }: PropsWithChildren) {
  const { isAuth, isLoading } = useAuth();

  if (isLoading) {
    return null;
  }

  if (!isAuth) {
    return <Navigate to={routes.login} replace />;
  }

  return children;
}
