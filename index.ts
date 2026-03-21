import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDb from "./src/config/db";
import authRouter from "./src/route/auth.route";
import adminRouter from "./src/route/admin.route";
import bookingRouter from "./src/route/booking.route";
import ApiError from "./src/utils/apiError";
import errorHandler from "./src/middleware/errorHandler";

dotenv.config();
const app = express();
const PORT = Number(process.env.PORT ?? 3000);

app.use(
  cors({
    origin: process.env.FRONTEND_ORIGIN ?? true,
  }),
);
app.use(express.json());

app.get("/health", (_req, res) => {
  res.status(200).json({ ok: true });
});

app.use("/api/v1/auth", authRouter);
app.use("/api/v1/admin", adminRouter);
app.use("/api/v1/booking", bookingRouter);

app.use((_req, _res, next) => {
  next(new ApiError(404, "Route not found"));
});

app.use(errorHandler);

async function start() {
  await connectDb();
  app.listen(PORT, () => {
    console.log(`✅ app is running on port ${PORT}`);
  });
}

start().catch((err) => {
  const message = err instanceof Error ? err.message : String(err);
  console.error("❌ Failed to start server:", message);
  process.exit(1);
});
