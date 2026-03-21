"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const bookingSchema = new mongoose_1.default.Schema({
    showId: { type: mongoose_1.default.Schema.Types.ObjectId, ref: "Show", required: true },
    movieId: { type: mongoose_1.default.Schema.Types.ObjectId, ref: "Movie", required: true },
    userId: { type: String, required: true, trim: true },
    seats: {
        type: [Number],
        required: true,
        validate: {
            validator(value) {
                return Array.isArray(value) && value.length > 0;
            },
            message: "At least one seat is required",
        },
    },
    totalPrice: { type: Number, required: true, min: 0 },
}, { timestamps: true });
const Booking = mongoose_1.default.model("Booking", bookingSchema);
exports.default = Booking;
//# sourceMappingURL=booking.model.js.map