import express, { type ErrorRequestHandler } from "express";
import { authRouter } from "@/routes/auth.routes";

export const app = express();

app.use(express.json());

app.use("/api/auth", authRouter);

const handleError: ErrorRequestHandler = (error: unknown, _request, response, _next) => {
  if (error instanceof SyntaxError && "type" in error && error.type === "entity.parse.failed") {
    return response.status(400).json({ message: "Некорректный JSON" });
  }

  return response.status(500).json({ message: "Внутренняя ошибка сервера" });
};

app.use(handleError);
