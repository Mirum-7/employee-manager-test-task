import { useState, type ComponentProps, type FC } from "react";
import clsx from "clsx";
import { Input } from "../input";
import styles from "./PasswordInput.module.css";

type PasswordInputProps = Omit<ComponentProps<"input">, "type">;

export const PasswordInput: FC<PasswordInputProps> = ({ className, ...rest }) => {
  const [visible, setVisible] = useState(false);

  return (
    <div className={styles.wrapper}>
      <Input
        type={visible ? "text" : "password"}
        className={clsx(styles.password, className)}
        {...rest}
      />
      <button
        type="button"
        className={styles.toggle}
        disabled={rest.disabled}
        aria-controls={rest.id}
        aria-label={visible ? "Скрыть пароль" : "Показать пароль"}
        onClick={() => setVisible(!visible)}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
          <circle cx="12" cy="12" r="3" />
          {visible && <path d="M3 3l18 18" />}
        </svg>
      </button>
    </div>
  );
};
