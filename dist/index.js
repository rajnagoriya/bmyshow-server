"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var _a, _b;
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const cors_1 = __importDefault(require("cors"));
const db_1 = __importDefault(require("./src/config/db"));
const auth_route_1 = __importDefault(require("./src/route/auth.route"));
const admin_route_1 = __importDefault(require("./src/route/admin.route"));
const booking_route_1 = __importDefault(require("./src/route/booking.route"));
const apiError_1 = __importDefault(require("./src/utils/apiError"));
const errorHandler_1 = __importDefault(require("./src/middleware/errorHandler"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = Number((_a = process.env.PORT) !== null && _a !== void 0 ? _a : 3000);
app.use((0, cors_1.default)({
    origin: (_b = process.env.FRONTEND_ORIGIN) !== null && _b !== void 0 ? _b : true,
}));
app.use(express_1.default.json());
app.get("/health", (_req, res) => {
    res.status(200).json({ ok: true });
});
app.use("/api/v1/auth", auth_route_1.default);
app.use("/api/v1/admin", admin_route_1.default);
app.use("/api/v1/booking", booking_route_1.default);
app.use((_req, _res, next) => {
    next(new apiError_1.default(404, "Route not found"));
});
app.use(errorHandler_1.default);
function start() {
    return __awaiter(this, void 0, void 0, function* () {
        yield (0, db_1.default)();
        app.listen(PORT, () => {
            console.log(`✅ app is running on port ${PORT}`);
        });
    });
}
start().catch((err) => {
    const message = err instanceof Error ? err.message : String(err);
    console.error("❌ Failed to start server:", message);
    process.exit(1);
});
//# sourceMappingURL=index.js.map