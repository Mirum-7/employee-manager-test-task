import type { ComponentProps, FC } from "react";
import clsx from "clsx";
import styles from "./Button.module.css";

type ButtonProps = ComponentProps<"button">;

export const Button: FC<ButtonProps> = ({ className, ...rest }) => {
  return <button className={clsx(styles.button, className)} {...rest} />;
};
