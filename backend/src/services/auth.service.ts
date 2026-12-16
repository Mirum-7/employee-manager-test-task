import { argon2id, hash, verify } from "argon2";
import { errors, jwtVerify, SignJWT } from "jose";
import { env } from "@/config/env";
import type { User } from "@/generated/prisma/client";
import { createUser, findUserByEmail } from "@/models/user.model";
import type { LoginInput, RegisterInput } from "@/schemas/auth.schema";

async function createAuthResult({ id, email }: Pick<User, "id" | "email">) {
  const token = await new SignJWT()
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(String(id))
    .setIssuedAt()
    .setExpirationTime("1h")
    .sign(env.JWT_SECRET);

  return { user: { id, email }, token };
}

export async function verifyToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, env.JWT_SECRET, {
      algorithms: ["HS256"],
      requiredClaims: ["sub", "exp"],
    });

    if (typeof payload.sub !== "string" || !/^[1-9]\d*$/.test(payload.sub)) {
      return null;
    }

    const id = Number(payload.sub);
    return id <= 2_147_483_647 ? id : null;
  } catch (error) {
    if (error instanceof errors.JOSEError) {
      return null;
    }

    throw error;
  }
}

export async function register({ email, password }: RegisterInput) {
  if (await findUserByEmail(email)) {
    return null;
  }

  const passwordHash = await hash(password, { type: argon2id });
  const user = await createUser(email, passwordHash);

  return user ? createAuthResult(user) : null;
}

export async function login({ email, password }: LoginInput) {
  const user = await findUserByEmail(email);

  if (!user || !(await verify(user.passwordHash, password))) {
    return null;
  }

  return createAuthResult(user);
}
