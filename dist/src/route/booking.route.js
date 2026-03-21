"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const booking_controller_1 = require("../controller/booking.controller");
const router = (0, express_1.Router)();
router.get("/movies", booking_controller_1.listMovies);
router.get("/movies/:id", booking_controller_1.getMovieById);
router.get("/shows/:movieId", booking_controller_1.listShowsForMovie);
router.post("/seats/lock", booking_controller_1.lockSeats);
router.post("/book", booking_controller_1.createBooking);
router.get("/bookings/:userId", booking_controller_1.getBookingHistory);
exports.default = router;
//# sourceMappingURL=booking.route.js.map