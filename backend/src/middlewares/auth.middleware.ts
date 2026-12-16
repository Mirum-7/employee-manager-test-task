import type { NextFunction, Request, Response } from "express";
import type { User } from "@/generated/prisma/client";
import { findUserById } from "@/models/user.model";
import { verifyToken } from "@/services/auth.service";

export type AuthLocals = { user: Pick<User, "id" | "email"> };

export async function requireAuth(
  request: Request,
  response: Response<unknown, AuthLocals>,
  next: NextFunction,
) {
  const token = request.get("Authorization")?.match(/^Bearer +(\S+)$/i)?.[1];
  const userId = token ? await verifyToken(token) : null;
  const user = userId === null ? null : await findUserById(userId);

  if (!user) {
    return response.status(401).json({ message: "Требуется авторизация" });
  }

  response.locals.user = user;
  next();
}
