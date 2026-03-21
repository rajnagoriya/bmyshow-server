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
exports.getBookingHistory = exports.createBooking = exports.lockSeats = exports.listShowsForMovie = exports.getMovieById = exports.listMovies = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const booking_model_1 = __importDefault(require("../model/booking.model"));
const movie_model_1 = __importDefault(require("../model/movie.model"));
const show_model_1 = __importDefault(require("../model/show.model"));
const asyncHandler_1 = __importDefault(require("../utils/asyncHandler"));
const apiError_1 = __importDefault(require("../utils/apiError"));
const apiResponse_1 = __importDefault(require("../utils/apiResponse"));
const seatPricing_1 = require("../utils/seatPricing");
const LOCK_MS = 2 * 60 * 1000;
function uniqueSortedSeats(input) {
    if (!Array.isArray(input))
        return [];
    const parsed = input.map((n) => Number(n));
    const unique = [...new Set(parsed)];
    return unique.sort((a, b) => a - b);
}
function releaseExpiredLocks(show) {
    const now = Date.now();
    show.seats.forEach((seat) => {
        if (seat.lockedBy && seat.lockExpiry && new Date(seat.lockExpiry).getTime() <= now) {
            seat.lockedBy = null;
            seat.lockExpiry = null;
        }
    });
}
function validateSeatRangeOrThrow(seats) {
    if (!seats.length) {
        throw new apiError_1.default(400, "Seats array cannot be empty");
    }
    const invalid = seats.filter((seat) => !Number.isInteger(seat) || seat < 1 || seat > 30);
    if (invalid.length) {
        throw new apiError_1.default(400, `Invalid seat numbers: ${invalid.join(", ")}`);
    }
}
exports.listMovies = (0, asyncHandler_1.default)((_req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const movies = yield movie_model_1.default.find().sort({ createdAt: -1 });
    return res.status(200).json(new apiResponse_1.default({ message: "Movies fetched", data: movies }));
}));
exports.getMovieById = (0, asyncHandler_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = String(req.params.id);
    if (!mongoose_1.default.Types.ObjectId.isValid(id)) {
        throw new apiError_1.default(400, "Invalid movie id");
    }
    const movie = yield movie_model_1.default.findById(id);
    if (!movie) {
        throw new apiError_1.default(404, "Movie not found");
    }
    return res.status(200).json(new apiResponse_1.default({ message: "Movie fetched", data: movie }));
}));
exports.listShowsForMovie = (0, asyncHandler_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const movieId = String(req.params.movieId);
    if (!mongoose_1.default.Types.ObjectId.isValid(movieId)) {
        throw new apiError_1.default(400, "Invalid movieId");
    }
    const movieExists = yield movie_model_1.default.exists({ _id: movieId });
    if (!movieExists) {
        throw new apiError_1.default(404, "Movie not found");
    }
    const shows = yield show_model_1.default.find({ movieId: new mongoose_1.default.Types.ObjectId(movieId) }).sort({ createdAt: -1 });
    return res.status(200).json(new apiResponse_1.default({ message: "Shows fetched", data: shows }));
}));
exports.lockSeats = (0, asyncHandler_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    const { showId, userId } = (_a = req.body) !== null && _a !== void 0 ? _a : {};
    const seats = uniqueSortedSeats((_b = req.body) === null || _b === void 0 ? void 0 : _b.seats);
    if (!showId || !userId) {
        throw new apiError_1.default(400, "showId and userId are required");
    }
    if (!mongoose_1.default.Types.ObjectId.isValid(String(showId))) {
        throw new apiError_1.default(400, "Invalid showId");
    }
    validateSeatRangeOrThrow(seats);
    const show = yield show_model_1.default.findById(showId);
    if (!show) {
        throw new apiError_1.default(404, "Show not found");
    }
    releaseExpiredLocks(show);
    const unavailable = [];
    show.seats.forEach((seat) => {
        if (seats.includes(seat.seatNumber)) {
            const lockedByAnother = seat.lockedBy && seat.lockedBy !== userId;
            if (seat.isBooked || lockedByAnother) {
                unavailable.push(seat.seatNumber);
            }
        }
    });
    if (unavailable.length) {
        throw new apiError_1.default(409, `Seats unavailable: ${unavailable.join(", ")}`);
    }
    const lockExpiry = new Date(Date.now() + LOCK_MS);
    show.seats.forEach((seat) => {
        if (seats.includes(seat.seatNumber)) {
            seat.lockedBy = userId;
            seat.lockExpiry = lockExpiry;
        }
    });
    try {
        yield show.save();
    }
    catch (error) {
        if ((error === null || error === void 0 ? void 0 : error.name) === "VersionError") {
            throw new apiError_1.default(409, "Seat state changed, please retry");
        }
        throw error;
    }
    return res.status(200).json(new apiResponse_1.default({
        message: "Seats locked for 2 minutes",
        data: { showId, seats, lockExpiry },
    }));
}));
exports.createBooking = (0, asyncHandler_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    const { showId, userId } = (_a = req.body) !== null && _a !== void 0 ? _a : {};
    const seats = uniqueSortedSeats((_b = req.body) === null || _b === void 0 ? void 0 : _b.seats);
    if (!showId || !userId) {
        throw new apiError_1.default(400, "showId and userId are required");
    }
    if (!mongoose_1.default.Types.ObjectId.isValid(String(showId))) {
        throw new apiError_1.default(404, "Show not found");
    }
    validateSeatRangeOrThrow(seats);
    const show = yield show_model_1.default.findById(showId);
    if (!show) {
        throw new apiError_1.default(404, "Show not found");
    }
    releaseExpiredLocks(show);
    const conflicts = [];
    show.seats.forEach((seat) => {
        if (!seats.includes(seat.seatNumber))
            return;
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
        throw new apiError_1.default(409, `Cannot book seats: ${conflicts.join(", ")}`);
    }
    show.seats.forEach((seat) => {
        if (!seats.includes(seat.seatNumber))
            return;
        seat.isBooked = true;
        seat.lockedBy = null;
        seat.lockExpiry = null;
    });
    try {
        yield show.save();
    }
    catch (error) {
        if ((error === null || error === void 0 ? void 0 : error.name) === "VersionError") {
            throw new apiError_1.default(409, "Seat state changed, please retry booking");
        }
        throw error;
    }
    const totalPrice = (0, seatPricing_1.getTotalPrice)(seats);
    const booking = yield booking_model_1.default.create({
        showId: show._id,
        movieId: show.movieId,
        userId: String(userId),
        seats,
        totalPrice,
    });
    const priceBreakdown = seats.map((seat) => ({ seatNumber: seat, price: (0, seatPricing_1.getSeatPrice)(seat) }));
    return res.status(201).json(new apiResponse_1.default({
        message: "Booking confirmed",
        data: { booking, priceBreakdown },
    }));
}));
exports.getBookingHistory = (0, asyncHandler_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { userId } = req.params;
    if (!userId) {
        throw new apiError_1.default(400, "userId is required");
    }
    const bookings = yield booking_model_1.default.find({ userId })
        .populate("movieId", "title genre language duration")
        .populate("showId", "time")
        .sort({ createdAt: -1 });
    return res.status(200).json(new apiResponse_1.default({ message: "Booking history fetched", data: bookings }));
}));
//# sourceMappingURL=booking.controller.js.map