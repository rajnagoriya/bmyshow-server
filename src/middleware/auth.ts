import type { NextFunction, Request, Response } from "express";
import ApiError from "../utils/apiError";
import { verifyAccessToken, type UserRole } from "../utils/tokens";

export type AuthenticatedRequest = Request & { userId?: string; userRole?: UserRole };

export default function auth(req: AuthenticatedRequest, _res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) {
    return next(new ApiError(401, "Missing access token"));
  }

  const token = header.slice("Bearer ".length).trim();
  try {
    const { sub, role } = verifyAccessToken(token);
    req.userId = sub;
    req.userRole = role;
    return next();
  } catch {
    return next(new ApiError(401, "Invalid access token"));
  }
}

