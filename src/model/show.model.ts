import mongoose from "mongoose";

const seatSchema = new mongoose.Schema(
  {
    seatNumber: { type: Number, required: true },
    isBooked: { type: Boolean, default: false },
    lockedBy: { type: String, default: null },
    lockExpiry: { type: Date, default: null },
  },
  { _id: false },
);

const showSchema = new mongoose.Schema(
  {
    movieId: { type: mongoose.Schema.Types.ObjectId, ref: "Movie", required: true },
    time: { type: String, required: true },
    totalSeats: { type: Number, required: true, min: 1, max: 30, default: 30 },
    seats: { type: [seatSchema], default: [] },
  },
  {
    timestamps: true,
    optimisticConcurrency: true,
  },
);

const Show = mongoose.model("Show", showSchema);

export default Show;

