import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { getAuthError, useAuth, useLoginMutation } from "@/shared/auth";
import { loginSchema, type LoginFormValues } from "./login.schema";

export function useLoginForm() {
  const { setSession } = useAuth();
  const { mutate, isPending } = useLoginMutation();
  const { register, handleSubmit, setError, formState: { errors } } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = handleSubmit(({ email, password }) => {
    if (isPending) {
      return;
    }

    mutate({ email, password }, {
      onSuccess: setSession,
      onError(error) {
        setError("root.server", { message: getAuthError(error) });
      },
    });
  });

  return { register, errors, onSubmit, isPending };
}
