import type { NextFunction, Request, Response } from "express";
type AsyncRouteHandler = (req: Request, res: Response, next: NextFunction) => Promise<unknown>;
export default function asyncHandler(fn: AsyncRouteHandler): (req: Request, res: Response, next: NextFunction) => void;
export {};
//# sourceMappingURL=asyncHandler.d.ts.map