import type { NextFunction, Request, Response } from "express";
import { type UserRole } from "../utils/tokens";
export type AuthenticatedRequest = Request & {
    userId?: string;
    userRole?: UserRole;
};
export default function auth(req: AuthenticatedRequest, _res: Response, next: NextFunction): void;
//# sourceMappingURL=auth.d.ts.map