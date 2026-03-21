"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = getEnv;
function getEnv(key) {
    const value = process.env[key];
    if (!value) {
        throw new Error(`${key} is missing`);
    }
    return value;
}
//# sourceMappingURL=getEnv.js.map