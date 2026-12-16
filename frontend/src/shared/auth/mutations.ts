import { useMutation } from "@tanstack/react-query";
import { login, register } from "@/shared/api";
import { useAuth } from "./useAuth";

export function useLoginMutation() {
  const { setSession } = useAuth();

  return useMutation({
    mutationFn: login,
    onSuccess: setSession,
  });
}

export function useRegisterMutation() {
  const { setSession } = useAuth();

  return useMutation({
    mutationFn: register,
    onSuccess: setSession,
  });
}
