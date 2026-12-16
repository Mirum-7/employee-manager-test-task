import type { FC } from "react";
import { Link } from "react-router";
import { AuthLayout } from "@/shared/auth";
import { routes } from "@/shared/config";
import styles from "./NotFoundPage.module.css";

export const NotFoundPage: FC = () => (
  <AuthLayout>
    <h1>
      <span className={styles.code}>404</span>
      Страница не найдена
    </h1>
    <p className={styles.description}>
      Возможно, вы ошиблись в адресе или страница была удалена.
    </p>
    <Link className={styles.homeLink} to={routes.root}>
      Вернуться на главную
    </Link>
  </AuthLayout>
);
