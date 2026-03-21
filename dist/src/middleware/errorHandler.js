"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const apiError_1 = __importDefault(require("../utils/apiError"));
const errorHandler = (err, _req, res, _next) => {
    const isProd = process.env.NODE_ENV === "production";
    // Default
    let statusCode = 500;
    let message = "Something went wrong";
    let details = undefined;
    if (err instanceof apiError_1.default) {
        statusCode = err.statusCode;
        message = err.message;
        details = err.details;
    }
    else if (err instanceof Error) {
        message = err.message || message;
    }
    // Mongoose-ish common cases (avoid importing mongoose here)
    const anyErr = err;
    if ((anyErr === null || anyErr === void 0 ? void 0 : anyErr.name) === "CastError") {
        statusCode = 400;
        message = "Invalid id";
    }
    if ((anyErr === null || anyErr === void 0 ? void 0 : anyErr.code) === 11000) {
        statusCode = 409;
        const keys = (anyErr === null || anyErr === void 0 ? void 0 : anyErr.keyValue) ? Object.keys(anyErr.keyValue) : [];
        message = keys.length ? `Duplicate value for: ${keys.join(", ")}` : "Duplicate key";
    }
    res.status(statusCode).json(Object.assign(Object.assign({ success: false, message }, (details ? { details } : {})), (!isProd && err instanceof Error && err.stack ? { stack: err.stack } : {})));
};
exports.default = errorHandler;
//# sourceMappingURL=errorHandler.js.map