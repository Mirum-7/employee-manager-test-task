import type { PropsWithChildren } from "react";
import { Navigate } from "react-router";
import { routes } from "@/shared/config";

export function Private({ children }: PropsWithChildren) {
  const isAuthenticated = false;

  if (!isAuthenticated) {
    return <Navigate to={routes.login} replace />;
  }

  return children;
}
