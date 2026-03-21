"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const seatSchema = new mongoose_1.default.Schema({
    seatNumber: { type: Number, required: true },
    isBooked: { type: Boolean, default: false },
    lockedBy: { type: String, default: null },
    lockExpiry: { type: Date, default: null },
}, { _id: false });
const showSchema = new mongoose_1.default.Schema({
    movieId: { type: mongoose_1.default.Schema.Types.ObjectId, ref: "Movie", required: true },
    time: { type: String, required: true },
    totalSeats: { type: Number, required: true, min: 1, max: 30, default: 30 },
    seats: { type: [seatSchema], default: [] },
}, {
    timestamps: true,
    optimisticConcurrency: true,
});
const Show = mongoose_1.default.model("Show", showSchema);
exports.default = Show;
//# sourceMappingURL=show.model.js.map