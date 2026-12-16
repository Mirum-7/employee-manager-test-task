import { zodResolver } from "@hookform/resolvers/zod";
import { isAxiosError } from "axios";
import { useForm } from "react-hook-form";
import { getAuthError, useAuth, useRegisterMutation } from "@/shared/auth";
import { registerSchema, type RegisterFormValues } from "./register.schema";

export function useRegisterForm() {
  const { setSession } = useAuth();
  const { mutate, isPending } = useRegisterMutation();
  const { register, handleSubmit, setError, formState: { errors } } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = handleSubmit(({ email, password }) => {
    if (isPending) {
      return;
    }

    mutate({ email, password }, {
      onSuccess: setSession,
      onError(error) {
        if (isAxiosError(error) && error.response?.status === 409) {
          setError("email", { message: "Email уже зарегистрирован" }, { shouldFocus: true });
          return;
        }

        setError("root.server", { message: getAuthError(error) });
      },
    });
  });

  return { register, errors, onSubmit, isPending };
}
