"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const admin_controller_1 = require("../controller/admin.controller");
const auth_1 = __importDefault(require("../middleware/auth"));
const roleGuard_1 = __importDefault(require("../middleware/roleGuard"));
const router = (0, express_1.Router)();
router.post("/movies", auth_1.default, (0, roleGuard_1.default)("admin"), admin_controller_1.createMovie);
router.get("/movies", auth_1.default, (0, roleGuard_1.default)("admin"), admin_controller_1.listAdminMovies);
router.post("/shows", auth_1.default, (0, roleGuard_1.default)("admin"), admin_controller_1.createShow);
router.get("/shows", auth_1.default, (0, roleGuard_1.default)("admin"), admin_controller_1.listAdminShows);
exports.default = router;
//# sourceMappingURL=admin.route.js.map