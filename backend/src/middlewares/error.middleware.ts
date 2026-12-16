import type { ErrorRequestHandler, RequestHandler } from "express";

export const handleNotFound: RequestHandler = (_request, response) => {
  return response.status(404).json({ message: "Маршрут не найден" });
};

export const handleError: ErrorRequestHandler = (error: unknown, request, response, next) => {
  if (response.headersSent) {
    return next(error);
  }

  if (error instanceof Error && "type" in error) {
    switch (error.type) {
      case "entity.parse.failed":
        return response.status(400).json({ message: "Некорректный JSON" });
      case "entity.too.large":
        return response.status(413).json({ message: "Превышен допустимый размер запроса" });
      case "charset.unsupported":
      case "encoding.unsupported":
        return response.status(415).json({ message: "Неподдерживаемая кодировка запроса" });
    }
  }

  console.error("Внутренняя ошибка сервера", {
    method: request.method,
    route: request.route?.path,
    error: error instanceof Error ? error.constructor.name : "UnknownError",
  });

  return response.status(500).json({ message: "Внутренняя ошибка сервера" });
};
