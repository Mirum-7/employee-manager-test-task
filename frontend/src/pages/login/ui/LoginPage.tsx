import type { FC } from "react";
import { Link } from "react-router";
import { AuthForm, AuthField } from "@/shared/auth";
import { routes } from "@/shared/config";
import { CenteredLayout, Input, PasswordInput } from "@/shared/ui";
import { useLoginForm } from "../model";
import styles from "./LoginPage.module.css";

export const LoginPage: FC = () => {
  const { register, errors, onSubmit, isPending } = useLoginForm();

  return (
    <CenteredLayout>
      <h1>Вход в аккаунт</h1>
      <AuthForm
        className={styles.form}
        onSubmit={onSubmit}
        isPending={isPending}
        submitLabel={isPending ? "Входим…" : "Войти"}
        error={errors.root?.server?.message}
        footer={<>Нет аккаунта? <Link to={routes.register}>Зарегистрироваться</Link></>}
      >
        <AuthField id="email" label="Email" error={errors.email?.message}>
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
        </AuthField>

        <AuthField id="password" label="Пароль" error={errors.password?.message}>
          <PasswordInput
            id="password"
            autoComplete="current-password"
            readOnly={isPending}
            required
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? "password-error" : undefined}
            {...register("password")}
          />
        </AuthField>
      </AuthForm>
    </CenteredLayout>
  );
};
