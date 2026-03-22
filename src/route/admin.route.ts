import { Router } from "express";
import {
  createMovie,
  createShow,
  deleteMovie,
  deleteShow,
  listAdminMovies,
  listAdminShows,
  updateMovie,
  updateShow,
} from "../controller/admin.controller";
import auth from "../middleware/auth";
import roleGuard from "../middleware/roleGuard";

const router = Router();

router.post("/movies", auth, roleGuard("admin"), createMovie);
router.get("/movies", auth, roleGuard("admin"), listAdminMovies);
router.patch("/movies/:id", auth, roleGuard("admin"), updateMovie);
router.delete("/movies/:id", auth, roleGuard("admin"), deleteMovie);
router.post("/shows", auth, roleGuard("admin"), createShow);
router.get("/shows", auth, roleGuard("admin"), listAdminShows);
router.patch("/shows/:id", auth, roleGuard("admin"), updateShow);
router.delete("/shows/:id", auth, roleGuard("admin"), deleteShow);

export default router;

