import type { FC } from "react";
import { Link } from "react-router";
import { AuthLayout } from "@/shared/auth";
import { routes } from "@/shared/config";
import { Button, Input, PasswordInput } from "@/shared/ui";
import { useLoginForm } from "../model";
import styles from "./LoginPage.module.css";

export const LoginPage: FC = () => {
  const { register, errors, onSubmit, isPending } = useLoginForm();

  return (
    <AuthLayout>
      <h1>Вход в аккаунт</h1>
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
            autoComplete="current-password"
            readOnly={isPending}
            required
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? "password-error" : undefined}
            {...register("password")}
          />
          {errors.password && (
            <span id="password-error" role="alert">{errors.password.message}</span>
          )}
        </div>

        {errors.root?.server && <p role="alert">{errors.root.server.message}</p>}

        <Button type="submit" disabled={isPending}>
          {isPending ? "Входим…" : "Войти"}
        </Button>
      </form>

      <footer>
        Нет аккаунта? <Link to={routes.register}>Зарегистрироваться</Link>
      </footer>
    </AuthLayout>
  );
};
