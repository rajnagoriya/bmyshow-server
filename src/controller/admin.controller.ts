import mongoose from "mongoose";
import Booking from "../model/booking.model";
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

export const updateMovie = asyncHandler(async (req, res) => {
  const id = String(req.params.id);
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, "Invalid movie id");
  }

  const movie = await Movie.findById(id);
  if (!movie) {
    throw new ApiError(404, "Movie not found");
  }

  const { title, description, duration, genre, releaseDate, cast, language } = req.body ?? {};

  const hasUpdate = [title, description, duration, genre, releaseDate, cast, language].some((v) => v !== undefined);
  if (!hasUpdate) {
    throw new ApiError(400, "No fields to update");
  }

  if (title !== undefined) {
    const t = String(title).trim();
    if (!t) throw new ApiError(400, "Title cannot be empty");
    movie.title = t;
  }
  if (description !== undefined) {
    const d = String(description).trim();
    if (!d) throw new ApiError(400, "Description cannot be empty");
    movie.description = d;
  }
  if (genre !== undefined) {
    const g = String(genre).trim();
    if (!g) throw new ApiError(400, "Genre cannot be empty");
    movie.genre = g;
  }
  if (language !== undefined) {
    const l = String(language).trim();
    if (!l) throw new ApiError(400, "Language cannot be empty");
    movie.language = l;
  }
  if (releaseDate !== undefined) movie.releaseDate = new Date(releaseDate);
  if (cast !== undefined) {
    if (!Array.isArray(cast) || cast.length === 0) {
      throw new ApiError(400, "Cast must be a non-empty array");
    }
    movie.cast = cast.map((c: unknown) => String(c).trim()).filter(Boolean);
    if (movie.cast.length === 0) {
      throw new ApiError(400, "Cast must be a non-empty array");
    }
  }
  if (duration !== undefined) {
    if (!Number.isInteger(Number(duration)) || Number(duration) <= 0) {
      throw new ApiError(400, "Duration must be a positive integer");
    }
    movie.duration = Number(duration);
  }

  await movie.save();
  return res.status(200).json(new ApiResponse({ message: "Movie updated", data: movie }));
});

export const deleteMovie = asyncHandler(async (req, res) => {
  const id = String(req.params.id);
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, "Invalid movie id");
  }

  const movie = await Movie.findById(id);
  if (!movie) {
    throw new ApiError(404, "Movie not found");
  }

  const shows = await Show.find({ movieId: id }).select("_id");
  const showIds = shows.map((s) => s._id);

  await Booking.deleteMany({
    $or: [{ movieId: id }, { showId: { $in: showIds } }],
  });
  await Show.deleteMany({ movieId: id });
  await Movie.findByIdAndDelete(id);

  return res.status(200).json(new ApiResponse({ message: "Movie and related shows/bookings removed" }));
});

export const updateShow = asyncHandler(async (req, res) => {
  const id = String(req.params.id);
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, "Invalid show id");
  }

  const show = await Show.findById(id);
  if (!show) {
    throw new ApiError(404, "Show not found");
  }

  const { time } = req.body ?? {};
  if (time === undefined || time === null || String(time).trim() === "") {
    throw new ApiError(400, "time is required");
  }
  show.time = String(time);

  try {
    await show.save();
  } catch (error: unknown) {
    const err = error as { name?: string };
    if (err?.name === "VersionError") {
      throw new ApiError(409, "Show was modified concurrently, please retry");
    }
    throw error;
  }

  return res.status(200).json(new ApiResponse({ message: "Show updated", data: show }));
});

export const deleteShow = asyncHandler(async (req, res) => {
  const id = String(req.params.id);
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, "Invalid show id");
  }

  const show = await Show.findById(id);
  if (!show) {
    throw new ApiError(404, "Show not found");
  }

  await Booking.deleteMany({ showId: id });
  await Show.findByIdAndDelete(id);

  return res.status(200).json(new ApiResponse({ message: "Show and related bookings removed" }));
});

