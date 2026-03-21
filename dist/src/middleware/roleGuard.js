"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = roleGuard;
const apiError_1 = __importDefault(require("../utils/apiError"));
function roleGuard(expectedRole) {
    return (req, _res, next) => {
        if (!req.userId) {
            return next(new apiError_1.default(401, "Unauthorized"));
        }
        if (req.userRole !== expectedRole) {
            return next(new apiError_1.default(403, `Forbidden: ${expectedRole} role required`));
        }
        return next();
    };
}
//# sourceMappingURL=roleGuard.js.map