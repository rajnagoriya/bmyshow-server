"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.signAccessToken = signAccessToken;
exports.verifyAccessToken = verifyAccessToken;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const getEnv_1 = __importDefault(require("./getEnv"));
function getAccessSecret() {
    var _a, _b;
    return (_b = (_a = process.env.ACCESS_TOKEN_SECRET) !== null && _a !== void 0 ? _a : process.env.JWT_SECRET) !== null && _b !== void 0 ? _b : (0, getEnv_1.default)("JWT_SECRET");
}
function signAccessToken(userId, role) {
    var _a;
    const expiresIn = ((_a = process.env.ACCESS_TOKEN_EXPIRES_IN) !== null && _a !== void 0 ? _a : "15m");
    return jsonwebtoken_1.default.sign({ sub: userId, role, typ: "access" }, getAccessSecret(), { expiresIn });
}
function verifyAccessToken(token) {
    const payload = jsonwebtoken_1.default.verify(token, getAccessSecret());
    if ((payload === null || payload === void 0 ? void 0 : payload.typ) !== "access" || !(payload === null || payload === void 0 ? void 0 : payload.sub) || !(payload === null || payload === void 0 ? void 0 : payload.role))
        throw new Error("Invalid access token");
    if (payload.role !== "user" && payload.role !== "admin")
        throw new Error("Invalid access token");
    return { sub: String(payload.sub), role: payload.role };
}
//# sourceMappingURL=tokens.js.map