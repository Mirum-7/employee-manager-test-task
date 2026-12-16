import type { ComponentProps, FC } from "react";
import clsx from "clsx";
import styles from "./Input.module.css";

type InputProps = ComponentProps<"input">;

export const Input: FC<InputProps> = ({ className, ...rest }) => {
  return <input className={clsx(styles.input, className)} {...rest} />;
};
