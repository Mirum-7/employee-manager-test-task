import type { FC } from "react";
import { Link } from "react-router";
import { AuthLayout } from "@/shared/auth";
import { routes } from "@/shared/config";
import { Button, Input, PasswordInput } from "@/shared/ui";
import { useRegisterForm } from "../model";
import styles from "./RegisterPage.module.css";

export const RegisterPage: FC = () => {
  const { register, errors, onSubmit, isPending } = useRegisterForm();

  return (
    <AuthLayout>
      <h1>Создание аккаунта</h1>
      <form className={styles.form} onSubmit={onSubmit} noValidate>
        <div>
          <label htmlFor="email">Email</label>
          <Input
            id="email"
            type="email"
            placeholder="name@example.com"
            autoComplete="email"
            readOnly={isPending}
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
          {errors.email && (
            <span id="email-error" role="alert">{errors.email.message}</span>
          )}
        </div>

        <div>
          <label htmlFor="password">Пароль</label>
          <PasswordInput
            id="password"
            autoComplete="new-password"
            readOnly={isPending}
            required
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? "password-error" : "password-hint"}
            {...register("password", { deps: "confirmPassword" })}
          />
          <p id="password-hint" className={styles.hint}>
            От 10 до 128 символов, заглавная и строчная буквы, цифра и специальный символ.
          </p>
          {errors.password && (
            <span id="password-error" role="alert">{errors.password.message}</span>
          )}
        </div>

        <div>
          <label htmlFor="confirmPassword">Повторите пароль</label>
          <PasswordInput
            id="confirmPassword"
            autoComplete="new-password"
            readOnly={isPending}
            required
            aria-invalid={Boolean(errors.confirmPassword)}
            aria-describedby={errors.confirmPassword ? "confirm-error" : undefined}
            {...register("confirmPassword")}
          />
          {errors.confirmPassword && (
            <span id="confirm-error" role="alert">{errors.confirmPassword.message}</span>
          )}
        </div>

        {errors.root?.server && <p role="alert">{errors.root.server.message}</p>}

        <Button type="submit" disabled={isPending}>
          {isPending ? "Регистрируем…" : "Зарегистрироваться"}
        </Button>
      </form>

      <footer>
        Уже есть аккаунт? <Link to={routes.login}>Войти</Link>
      </footer>
    </AuthLayout>
  );
};
