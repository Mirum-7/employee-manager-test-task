import type { ComponentProps, FC } from "react";
import clsx from "clsx";
import { SearchIcon } from "@/shared/assets/icons";
import { Input } from "../input";
import styles from "./SearchInput.module.css";

type SearchInputProps = Omit<ComponentProps<"input">, "type">;

export const SearchInput: FC<SearchInputProps> = ({ className, ...rest }) => {
  return (
    <div className={styles.wrapper}>
      <SearchIcon aria-hidden="true" />
      <Input type="search" className={clsx(styles.input, className)} {...rest} />
    </div>
  );
};
