import type { ComponentProps, FC } from "react";
import clsx from "clsx";
import { ChevronDownIcon } from "@/shared/assets/icons";
import styles from "./Select.module.css";

type SelectProps = ComponentProps<"select">;

export const Select: FC<SelectProps> = ({ className, ...rest }) => {
  return (
    <div className={styles.wrapper}>
      <select className={clsx(styles.select, className)} {...rest} />
      <ChevronDownIcon aria-hidden="true" />
    </div>
  );
};
