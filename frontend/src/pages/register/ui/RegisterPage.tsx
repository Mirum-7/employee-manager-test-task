import type { FC } from "react";
import { Link } from "react-router";
import { AuthForm, AuthField } from "@/shared/auth";
import { routes } from "@/shared/config";
import { CenteredLayout, Input, PasswordInput } from "@/shared/ui";
import { useRegisterForm } from "../model";
import styles from "./RegisterPage.module.css";

export const RegisterPage: FC = () => {
  const { register, errors, onSubmit, isPending } = useRegisterForm();

  return (
    <CenteredLayout>
      <h1>Создание аккаунта</h1>
      <AuthForm
        className={styles.form}
        onSubmit={onSubmit}
        isPending={isPending}
        submitLabel={isPending ? "Регистрируем…" : "Зарегистрироваться"}
        error={errors.root?.server?.message}
        footer={<>Уже есть аккаунт? <Link to={routes.login}>Войти</Link></>}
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
        </AuthField>

        <AuthField id="confirmPassword" label="Повторите пароль" error={errors.confirmPassword?.message}>
          <PasswordInput
            id="confirmPassword"
            autoComplete="new-password"
            readOnly={isPending}
            required
            aria-invalid={Boolean(errors.confirmPassword)}
            aria-describedby={errors.confirmPassword ? "confirmPassword-error" : undefined}
            {...register("confirmPassword")}
          />
        </AuthField>
      </AuthForm>
    </CenteredLayout>
  );
};
