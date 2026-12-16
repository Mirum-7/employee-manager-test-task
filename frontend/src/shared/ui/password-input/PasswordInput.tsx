import { useState, type ComponentProps, type FC } from "react";
import clsx from "clsx";
import { EyeIcon, EyeOffIcon } from "@/shared/assets/icons";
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
        {visible ? <EyeOffIcon aria-hidden="true" /> : <EyeIcon aria-hidden="true" />}
      </button>
    </div>
  );
};
