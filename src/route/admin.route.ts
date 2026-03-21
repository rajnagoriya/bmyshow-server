import { Router } from "express";
import {
  createMovie,
  createShow,
  listAdminMovies,
  listAdminShows,
} from "../controller/admin.controller";
import auth from "../middleware/auth";
import roleGuard from "../middleware/roleGuard";

const router = Router();

router.post("/movies", auth, roleGuard("admin"), createMovie);
router.get("/movies", auth, roleGuard("admin"), listAdminMovies);
router.post("/shows", auth, roleGuard("admin"), createShow);
router.get("/shows", auth, roleGuard("admin"), listAdminShows);

export default router;

