import { zodResolver } from "@hookform/resolvers/zod";
import { isAxiosError } from "axios";
import { useForm } from "react-hook-form";
import { useCreateEmployeeMutation, type CreateEmployeeInput } from "@/entities/employee";
import { createEmployeeSchema, type CreateEmployeeFormValues } from "./createEmployee.schema";

export function useCreateEmployeeForm() {
  const { mutate, isPending, isSuccess, reset: resetMutation } = useCreateEmployeeMutation();
  const { register, control, handleSubmit, reset, setError, formState: { errors } } =
    useForm<CreateEmployeeFormValues, unknown, CreateEmployeeInput>({
      resolver: zodResolver(createEmployeeSchema),
      defaultValues: { lastName: "", firstName: "", patronymic: "", position: "", departmentId: null },
    });

  const onSubmit = handleSubmit((input) => {
    if (isPending) {
      return;
    }

    mutate(input, {
      onSuccess() {
        reset();
      },
      onError(error) {
        if (isAxiosError(error) && error.response?.status === 404) {
          setError("departmentId", { message: "Отдел не найден. Выберите другой отдел" });
          return;
        }

        setError("root.server", { message: "Не удалось добавить сотрудника. Попробуйте ещё раз" });
      },
    });
  }, isSuccess ? resetMutation : undefined);

  return { register, control, errors, onSubmit, isPending, isSuccess, resetMutation };
}
