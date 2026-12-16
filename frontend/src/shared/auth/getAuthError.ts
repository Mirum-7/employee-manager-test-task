import { isAxiosError } from "axios";

export function getAuthError(error: unknown) {
  if (isAxiosError<{ message?: unknown }>(error)) {
    if (!error.response) {
      return "Не удалось подключиться к серверу. Попробуйте ещё раз";
    }

    const { status, data } = error.response;

    if (status === 401) {
      return "Неверный email или пароль";
    }

    if (status === 400 && typeof data?.message === "string") {
      return data.message;
    }
  }

  return "Что-то пошло не так. Попробуйте ещё раз";
}
