import type { ErrorRequestHandler } from "express";
import ApiError from "../utils/apiError";

const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  const isProd = process.env.NODE_ENV === "production";

  // Default
  let statusCode = 500;
  let message = "Something went wrong";
  let details: unknown = undefined;

  if (err instanceof ApiError) {
    statusCode = err.statusCode;
    message = err.message;
    details = err.details;
  } else if (err instanceof Error) {
    message = err.message || message;
  }

  // Mongoose-ish common cases (avoid importing mongoose here)
  const anyErr = err as any;
  if (anyErr?.name === "CastError") {
    statusCode = 400;
    message = "Invalid id";
  }

  if (anyErr?.code === 11000) {
    statusCode = 409;
    const keys = anyErr?.keyValue ? Object.keys(anyErr.keyValue) : [];
    message = keys.length ? `Duplicate value for: ${keys.join(", ")}` : "Duplicate key";
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(details ? { details } : {}),
    ...(!isProd && err instanceof Error && err.stack ? { stack: err.stack } : {}),
  });
};

export default errorHandler;

