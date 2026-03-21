import mongoose from "mongoose";
import Booking from "../model/booking.model";
import Movie from "../model/movie.model";
import Show from "../model/show.model";
import asyncHandler from "../utils/asyncHandler";
import ApiError from "../utils/apiError";
import ApiResponse from "../utils/apiResponse";
import { getSeatPrice, getTotalPrice } from "../utils/seatPricing";

const LOCK_MS = 2 * 60 * 1000;

function uniqueSortedSeats(input: unknown): number[] {
  if (!Array.isArray(input)) return [];
  const parsed = input.map((n) => Number(n));
  const unique = [...new Set(parsed)];
  return unique.sort((a, b) => a - b);
}

function releaseExpiredLocks(show: any) {
  const now = Date.now();
  show.seats.forEach((seat: any) => {
    if (seat.lockedBy && seat.lockExpiry && new Date(seat.lockExpiry).getTime() <= now) {
      seat.lockedBy = null;
      seat.lockExpiry = null;
    }
  });
}

function validateSeatRangeOrThrow(seats: number[]) {
  if (!seats.length) {
    throw new ApiError(400, "Seats array cannot be empty");
  }
  const invalid = seats.filter((seat) => !Number.isInteger(seat) || seat < 1 || seat > 30);
  if (invalid.length) {
    throw new ApiError(400, `Invalid seat numbers: ${invalid.join(", ")}`);
  }
}

export const listMovies = asyncHandler(async (_req, res) => {
  const movies = await Movie.find().sort({ createdAt: -1 });
  return res.status(200).json(new ApiResponse({ message: "Movies fetched", data: movies }));
});

export const getMovieById = asyncHandler(async (req, res) => {
  const id = String(req.params.id);
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, "Invalid movie id");
  }
  const movie = await Movie.findById(id);
  if (!movie) {
    throw new ApiError(404, "Movie not found");
  }
  return res.status(200).json(new ApiResponse({ message: "Movie fetched", data: movie }));
});

export const listShowsForMovie = asyncHandler(async (req, res) => {
  const movieId = String(req.params.movieId);
  if (!mongoose.Types.ObjectId.isValid(movieId)) {
    throw new ApiError(400, "Invalid movieId");
  }

  const movieExists = await Movie.exists({ _id: movieId });
  if (!movieExists) {
    throw new ApiError(404, "Movie not found");
  }

  const shows = await Show.find({ movieId: new mongoose.Types.ObjectId(movieId) }).sort({ createdAt: -1 });
  return res.status(200).json(new ApiResponse({ message: "Shows fetched", data: shows }));
});

export const lockSeats = asyncHandler(async (req, res) => {
  const { showId, userId } = req.body ?? {};
  const seats = uniqueSortedSeats(req.body?.seats);

  if (!showId || !userId) {
    throw new ApiError(400, "showId and userId are required");
  }
  if (!mongoose.Types.ObjectId.isValid(String(showId))) {
    throw new ApiError(400, "Invalid showId");
  }
  validateSeatRangeOrThrow(seats);

  const show = await Show.findById(showId);
  if (!show) {
    throw new ApiError(404, "Show not found");
  }

  releaseExpiredLocks(show);

  const unavailable: number[] = [];
  show.seats.forEach((seat: any) => {
    if (seats.includes(seat.seatNumber)) {
      const lockedByAnother = seat.lockedBy && seat.lockedBy !== userId;
      if (seat.isBooked || lockedByAnother) {
        unavailable.push(seat.seatNumber);
      }
    }
  });

  if (unavailable.length) {
    throw new ApiError(409, `Seats unavailable: ${unavailable.join(", ")}`);
  }

  const lockExpiry = new Date(Date.now() + LOCK_MS);
  show.seats.forEach((seat: any) => {
    if (seats.includes(seat.seatNumber)) {
      seat.lockedBy = userId;
      seat.lockExpiry = lockExpiry;
    }
  });

  try {
    await show.save();
  } catch (error: any) {
    if (error?.name === "VersionError") {
      throw new ApiError(409, "Seat state changed, please retry");
    }
    throw error;
  }

  return res.status(200).json(
    new ApiResponse({
      message: "Seats locked for 2 minutes",
      data: { showId, seats, lockExpiry },
    }),
  );
});

export const createBooking = asyncHandler(async (req, res) => {
  const { showId, userId } = req.body ?? {};
  const seats = uniqueSortedSeats(req.body?.seats);

  if (!showId || !userId) {
    throw new ApiError(400, "showId and userId are required");
  }
  if (!mongoose.Types.ObjectId.isValid(String(showId))) {
    throw new ApiError(404, "Show not found");
  }
  validateSeatRangeOrThrow(seats);

  const show = await Show.findById(showId);
  if (!show) {
    throw new ApiError(404, "Show not found");
  }

  releaseExpiredLocks(show);

  const conflicts: number[] = [];
  show.seats.forEach((seat: any) => {
    if (!seats.includes(seat.seatNumber)) return;
    if (seat.isBooked) {
      conflicts.push(seat.seatNumber);
      return;
    }
    const hasLock = !!seat.lockedBy;
    const lockBelongsToUser = seat.lockedBy === userId;
    if (hasLock && !lockBelongsToUser) {
      conflicts.push(seat.seatNumber);
    }
  });

  if (conflicts.length) {
    throw new ApiError(409, `Cannot book seats: ${conflicts.join(", ")}`);
  }

  show.seats.forEach((seat: any) => {
    if (!seats.includes(seat.seatNumber)) return;
    seat.isBooked = true;
    seat.lockedBy = null;
    seat.lockExpiry = null;
  });

  try {
    await show.save();
  } catch (error: any) {
    if (error?.name === "VersionError") {
      throw new ApiError(409, "Seat state changed, please retry booking");
    }
    throw error;
  }

  const totalPrice = getTotalPrice(seats);
  const booking = await Booking.create({
    showId: show._id,
    movieId: show.movieId,
    userId: String(userId),
    seats,
    totalPrice,
  });

  const priceBreakdown = seats.map((seat) => ({ seatNumber: seat, price: getSeatPrice(seat) }));
  return res.status(201).json(
    new ApiResponse({
      message: "Booking confirmed",
      data: { booking, priceBreakdown },
    }),
  );
});

export const getBookingHistory = asyncHandler(async (req, res) => {
  const { userId } = req.params;
  if (!userId) {
    throw new ApiError(400, "userId is required");
  }

  const bookings = await Booking.find({ userId })
    .populate("movieId", "title genre language duration")
    .populate("showId", "time")
    .sort({ createdAt: -1 });

  return res.status(200).json(new ApiResponse({ message: "Booking history fetched", data: bookings }));
});

