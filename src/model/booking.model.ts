import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    showId: { type: mongoose.Schema.Types.ObjectId, ref: "Show", required: true },
    movieId: { type: mongoose.Schema.Types.ObjectId, ref: "Movie", required: true },
    userId: { type: String, required: true, trim: true },
    seats: {
      type: [Number],
      required: true,
      validate: {
        validator(value: number[]) {
          return Array.isArray(value) && value.length > 0;
        },
        message: "At least one seat is required",
      },
    },
    totalPrice: { type: Number, required: true, min: 0 },
  },
  { timestamps: true },
);

const Booking = mongoose.model("Booking", bookingSchema);

export default Booking;

