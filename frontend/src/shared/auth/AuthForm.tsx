import type { ComponentProps, FC, PropsWithChildren, ReactNode } from "react";
import clsx from "clsx";
import { Button } from "@/shared/ui";
import styles from "./AuthForm.module.css";

interface AuthFormProps extends ComponentProps<"form"> {
  isPending: boolean;
  submitLabel: string;
  error?: string;
  footer: ReactNode;
}

export const AuthForm: FC<AuthFormProps> = ({
  className, children, isPending, submitLabel, error, footer, ...rest
}) => (
  <>
    <form className={clsx(styles.form, className)} noValidate {...rest}>
      {children}
      {error && <p className={styles.error} role="alert">{error}</p>}
      <Button className={styles.submit} type="submit" disabled={isPending}>
        {submitLabel}
      </Button>
    </form>
    <footer className={styles.footer}>{footer}</footer>
  </>
);

interface AuthFieldProps {
  id: string;
  label: string;
  error?: string;
}

export const AuthField: FC<PropsWithChildren<AuthFieldProps>> = ({ id, label, error, children }) => (
  <div className={styles.field}>
    <label className={styles.label} htmlFor={id}>{label}</label>
    {children}
    {error && <span className={styles.error} id={`${id}-error`} role="alert">{error}</span>}
  </div>
);
