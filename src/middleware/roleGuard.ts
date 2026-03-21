import type { NextFunction, Response } from "express";
import type { AuthenticatedRequest } from "./auth";
import ApiError from "../utils/apiError";

export default function roleGuard(expectedRole: "admin" | "user") {
  return (req: AuthenticatedRequest, _res: Response, next: NextFunction) => {
    if (!req.userId) {
      return next(new ApiError(401, "Unauthorized"));
    }
    if (req.userRole !== expectedRole) {
      return next(new ApiError(403, `Forbidden: ${expectedRole} role required`));
    }
    return next();
  };
}

