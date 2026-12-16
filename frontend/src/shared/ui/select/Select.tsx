import type { ComponentProps, FC } from "react";
import clsx from "clsx";
import styles from "./Select.module.css";

type SelectProps = ComponentProps<"select">;

export const Select: FC<SelectProps> = ({ className, ...rest }) => {
  return <select className={clsx(styles.select, className)} {...rest} />;
};
