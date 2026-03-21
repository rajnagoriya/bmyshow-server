"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = auth;
const apiError_1 = __importDefault(require("../utils/apiError"));
const tokens_1 = require("../utils/tokens");
function auth(req, _res, next) {
    const header = req.headers.authorization;
    if (!(header === null || header === void 0 ? void 0 : header.startsWith("Bearer "))) {
        return next(new apiError_1.default(401, "Missing access token"));
    }
    const token = header.slice("Bearer ".length).trim();
    try {
        const { sub, role } = (0, tokens_1.verifyAccessToken)(token);
        req.userId = sub;
        req.userRole = role;
        return next();
    }
    catch (_a) {
        return next(new apiError_1.default(401, "Invalid access token"));
    }
}
//# sourceMappingURL=auth.js.map