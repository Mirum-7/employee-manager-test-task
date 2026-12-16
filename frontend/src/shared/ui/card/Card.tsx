import type { ComponentProps, FC } from "react";
import clsx from "clsx";
import styles from "./Card.module.css";

type CardProps = ComponentProps<"div">;

export const Card: FC<CardProps> = ({ className, ...rest }) => {
  return <div className={clsx(styles.card, className)} {...rest} />;
};
