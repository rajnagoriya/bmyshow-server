import mongoose from "mongoose";
import Movie from "../model/movie.model";
import Show from "../model/show.model";
import asyncHandler from "../utils/asyncHandler";
import ApiError from "../utils/apiError";
import ApiResponse from "../utils/apiResponse";

export const createMovie = asyncHandler(async (req, res) => {
  const { title, description, duration, genre, releaseDate, cast, language } = req.body ?? {};

  if (!title || !description || !duration || !genre || !releaseDate || !cast || !language) {
    throw new ApiError(400, "All movie fields are required");
  }

  if (!Number.isInteger(Number(duration)) || Number(duration) <= 0) {
    throw new ApiError(400, "Duration must be a positive integer");
  }

  if (!Array.isArray(cast) || cast.length === 0) {
    throw new ApiError(400, "Cast must be a non-empty array");
  }

  const movie = await Movie.create({
    title,
    description,
    duration: Number(duration),
    genre,
    releaseDate,
    cast,
    language,
  });

  return res.status(201).json(new ApiResponse({ message: "Movie created", data: movie }));
});

export const listAdminMovies = asyncHandler(async (_req, res) => {
  const movies = await Movie.find().sort({ createdAt: -1 });
  return res.status(200).json(new ApiResponse({ message: "Movies fetched", data: movies }));
});

export const createShow = asyncHandler(async (req, res) => {
  const { movieId, time, totalSeats } = req.body ?? {};

  if (!movieId || !time || totalSeats === undefined) {
    throw new ApiError(400, "movieId, time and totalSeats are required");
  }

  if (!mongoose.Types.ObjectId.isValid(String(movieId))) {
    throw new ApiError(400, "Invalid movieId");
  }

  const movieExists = await Movie.exists({ _id: movieId });
  if (!movieExists) {
    throw new ApiError(404, "Movie not found");
  }

  if (Number(totalSeats) !== 30) {
    throw new ApiError(400, "totalSeats must be 30 for this test");
  }

  const show = await Show.create({
    movieId,
    time,
    totalSeats: 30,
    seats: Array.from({ length: 30 }, (_, idx) => ({
      seatNumber: idx + 1,
      isBooked: false,
      lockedBy: null,
      lockExpiry: null,
    })),
  });

  return res.status(201).json(new ApiResponse({ message: "Show created", data: show }));
});

export const listAdminShows = asyncHandler(async (req, res) => {
  const filterMovieId = req.query.movieId ? String(req.query.movieId) : undefined;
  const filter = filterMovieId ? { movieId: filterMovieId } : {};
  const shows = await Show.find(filter).populate("movieId").sort({ createdAt: -1 });
  return res.status(200).json(new ApiResponse({ message: "Shows fetched", data: shows }));
});

