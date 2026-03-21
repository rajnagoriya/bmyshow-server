import type { NextFunction, Response } from "express";
import type { AuthenticatedRequest } from "./auth";
export default function roleGuard(expectedRole: "admin" | "user"): (req: AuthenticatedRequest, _res: Response, next: NextFunction) => void;
//# sourceMappingURL=roleGuard.d.ts.map