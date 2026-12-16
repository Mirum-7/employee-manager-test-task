import type { ComponentProps, FC } from "react";
import clsx from "clsx";
import { Input } from "../input";
import styles from "./SearchInput.module.css";

type SearchInputProps = Omit<ComponentProps<"input">, "type">;

export const SearchInput: FC<SearchInputProps> = ({ className, ...rest }) => {
  return (
    <div className={styles.wrapper}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <circle cx="10" cy="10" r="7" />
        <path d="m15 15 6 6" />
      </svg>
      <Input type="search" className={clsx(styles.input, className)} {...rest} />
    </div>
  );
};
