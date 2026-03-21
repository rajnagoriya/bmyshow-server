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
exports.listAdminShows = exports.createShow = exports.listAdminMovies = exports.createMovie = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const movie_model_1 = __importDefault(require("../model/movie.model"));
const show_model_1 = __importDefault(require("../model/show.model"));
const asyncHandler_1 = __importDefault(require("../utils/asyncHandler"));
const apiError_1 = __importDefault(require("../utils/apiError"));
const apiResponse_1 = __importDefault(require("../utils/apiResponse"));
exports.createMovie = (0, asyncHandler_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const { title, description, duration, genre, releaseDate, cast, language } = (_a = req.body) !== null && _a !== void 0 ? _a : {};
    if (!title || !description || !duration || !genre || !releaseDate || !cast || !language) {
        throw new apiError_1.default(400, "All movie fields are required");
    }
    if (!Number.isInteger(Number(duration)) || Number(duration) <= 0) {
        throw new apiError_1.default(400, "Duration must be a positive integer");
    }
    if (!Array.isArray(cast) || cast.length === 0) {
        throw new apiError_1.default(400, "Cast must be a non-empty array");
    }
    const movie = yield movie_model_1.default.create({
        title,
        description,
        duration: Number(duration),
        genre,
        releaseDate,
        cast,
        language,
    });
    return res.status(201).json(new apiResponse_1.default({ message: "Movie created", data: movie }));
}));
exports.listAdminMovies = (0, asyncHandler_1.default)((_req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const movies = yield movie_model_1.default.find().sort({ createdAt: -1 });
    return res.status(200).json(new apiResponse_1.default({ message: "Movies fetched", data: movies }));
}));
exports.createShow = (0, asyncHandler_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const { movieId, time, totalSeats } = (_a = req.body) !== null && _a !== void 0 ? _a : {};
    if (!movieId || !time || totalSeats === undefined) {
        throw new apiError_1.default(400, "movieId, time and totalSeats are required");
    }
    if (!mongoose_1.default.Types.ObjectId.isValid(String(movieId))) {
        throw new apiError_1.default(400, "Invalid movieId");
    }
    const movieExists = yield movie_model_1.default.exists({ _id: movieId });
    if (!movieExists) {
        throw new apiError_1.default(404, "Movie not found");
    }
    if (Number(totalSeats) !== 30) {
        throw new apiError_1.default(400, "totalSeats must be 30 for this test");
    }
    const show = yield show_model_1.default.create({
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
    return res.status(201).json(new apiResponse_1.default({ message: "Show created", data: show }));
}));
exports.listAdminShows = (0, asyncHandler_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const filterMovieId = req.query.movieId ? String(req.query.movieId) : undefined;
    const filter = filterMovieId ? { movieId: filterMovieId } : {};
    const shows = yield show_model_1.default.find(filter).populate("movieId").sort({ createdAt: -1 });
    return res.status(200).json(new apiResponse_1.default({ message: "Shows fetched", data: shows }));
}));
//# sourceMappingURL=admin.controller.js.map