import { Router } from "express";
import {
  createBooking,
  getBookingHistory,
  getMovieById,
  listMovies,
  listShowsForMovie,
  lockSeats,
} from "../controller/booking.controller";

const router = Router();

router.get("/movies", listMovies);
router.get("/movies/:id", getMovieById);
router.get("/shows/:movieId", listShowsForMovie);
router.post("/seats/lock", lockSeats);
router.post("/book", createBooking);
router.get("/bookings/:userId", getBookingHistory);

export default router;

