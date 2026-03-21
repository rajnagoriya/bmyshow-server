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
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = exports.register = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const user_model_1 = __importDefault(require("../model/user.model"));
const asyncHandler_1 = __importDefault(require("../utils/asyncHandler"));
const apiError_1 = __importDefault(require("../utils/apiError"));
const apiResponse_1 = __importDefault(require("../utils/apiResponse"));
const tokens_1 = require("../utils/tokens");
exports.register = (0, asyncHandler_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const { firstName, lastName, email, password, role } = (_a = req.body) !== null && _a !== void 0 ? _a : {};
    if (!firstName || !lastName || !email || !password) {
        throw new apiError_1.default(400, "Missing required fields");
    }
    const normalizedRole = (role ? String(role).toLowerCase() : "user");
    if (normalizedRole !== "user" && normalizedRole !== "admin") {
        throw new apiError_1.default(400, "Role must be either user or admin");
    }
    const normalizedEmail = String(email).toLowerCase();
    const existing = yield user_model_1.default.findOne({ email: normalizedEmail });
    if (existing) {
        throw new apiError_1.default(409, "Email already in use");
    }
    const hashedPassword = yield bcryptjs_1.default.hash(String(password), 12);
    const user = yield user_model_1.default.create({
        firstName,
        lastName,
        email: normalizedEmail,
        password: hashedPassword,
        role: normalizedRole,
    });
    const accessToken = (0, tokens_1.signAccessToken)(String(user._id), user.role);
    return res.status(201).json(new apiResponse_1.default({
        message: "Registered successfully",
        data: {
            user: {
                id: user._id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                role: user.role,
            },
            accessToken,
        },
    }));
}));
exports.login = (0, asyncHandler_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const { email, password } = (_a = req.body) !== null && _a !== void 0 ? _a : {};
    if (!email || !password) {
        throw new apiError_1.default(400, "Missing email or password");
    }
    const normalizedEmail = String(email).toLowerCase();
    const user = yield user_model_1.default.findOne({ email: normalizedEmail }).select("+password +role");
    if (!user) {
        throw new apiError_1.default(401, "Invalid credentials");
    }
    const ok = yield bcryptjs_1.default.compare(String(password), user.password);
    if (!ok) {
        throw new apiError_1.default(401, "Invalid credentials");
    }
    const accessToken = (0, tokens_1.signAccessToken)(String(user._id), user.role);
    return res.status(200).json(new apiResponse_1.default({
        message: "Logged in successfully",
        data: {
            user: {
                id: user._id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                role: user.role,
            },
            accessToken,
        },
    }));
}));
//# sourceMappingURL=auth.controller.js.map