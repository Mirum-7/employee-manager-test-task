import type { Request, Response } from "express";
import type { AuthLocals } from "@/middlewares/auth.middleware";
import { loginSchema, registerSchema } from "@/schemas/auth.schema";
import * as authService from "@/services/auth.service";

export function getMe(_request: Request, response: Response<unknown, AuthLocals>) {
  return response.json({ user: response.locals.user });
}

export async function register(request: Request, response: Response) {
  const result = registerSchema.safeParse(request.body);

  if (!result.success) {
    return response.status(400).json({ message: result.error.issues[0].message });
  }

  const auth = await authService.register(result.data);

  if (!auth) {
    return response.status(409).json({ message: "Email уже зарегистрирован" });
  }

  return response.status(201).json(auth);
}

export async function login(request: Request, response: Response) {
  const result = loginSchema.safeParse(request.body);

  if (!result.success) {
    return response.status(400).json({ message: result.error.issues[0].message });
  }

  const auth = await authService.login(result.data);

  if (!auth) {
    return response.status(401).json({ message: "Неверный email или пароль" });
  }

  return response.json(auth);
}
