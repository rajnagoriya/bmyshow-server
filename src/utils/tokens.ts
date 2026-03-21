import jwt from "jsonwebtoken";
import getEnv from "./getEnv";

type ExpiresIn = Exclude<jwt.SignOptions["expiresIn"], undefined>;
export type UserRole = "user" | "admin";

function getAccessSecret(): jwt.Secret {
  return process.env.ACCESS_TOKEN_SECRET ?? process.env.JWT_SECRET ?? getEnv("JWT_SECRET");
}

export function signAccessToken(userId: string, role: UserRole): string {
  const expiresIn = (process.env.ACCESS_TOKEN_EXPIRES_IN ?? "15m") as ExpiresIn;
  return jwt.sign({ sub: userId, role, typ: "access" }, getAccessSecret(), { expiresIn } as jwt.SignOptions);
}

export function verifyAccessToken(token: string): { sub: string; role: UserRole } {
  const payload = jwt.verify(token, getAccessSecret()) as any;
  if (payload?.typ !== "access" || !payload?.sub || !payload?.role) throw new Error("Invalid access token");
  if (payload.role !== "user" && payload.role !== "admin") throw new Error("Invalid access token");
  return { sub: String(payload.sub), role: payload.role };
}

