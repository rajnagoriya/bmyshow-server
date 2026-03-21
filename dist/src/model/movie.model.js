"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const movieSchema = new mongoose_1.default.Schema({
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    duration: { type: Number, required: true, min: 1 },
    genre: { type: String, required: true },
    releaseDate: { type: Date, required: true },
    cast: {
        type: [String],
        required: true,
        validate: {
            validator(value) {
                return Array.isArray(value) && value.length > 0;
            },
            message: "Cast must contain at least one member",
        },
    },
    language: { type: String, required: true },
}, { timestamps: true });
const Movie = mongoose_1.default.model("Movie", movieSchema);
exports.default = Movie;
//# sourceMappingURL=movie.model.js.map