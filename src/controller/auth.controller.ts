import bcrypt from "bcryptjs";
import User from "../model/user.model";
import asyncHandler from "../utils/asyncHandler";
import ApiError from "../utils/apiError";
import ApiResponse from "../utils/apiResponse";
import { signAccessToken, type UserRole } from "../utils/tokens";




export const register = asyncHandler(async (req, res) => {
  const { firstName, lastName, email, password, role } = req.body ?? {};

  if (!firstName || !lastName || !email || !password) {
    throw new ApiError(400, "Missing required fields");
  }
  const normalizedRole = (role ? String(role).toLowerCase() : "user") as UserRole;
  if (normalizedRole !== "user" && normalizedRole !== "admin") {
    throw new ApiError(400, "Role must be either user or admin");
  }

  const normalizedEmail = String(email).toLowerCase();
  const existing = await User.findOne({ email: normalizedEmail });
  if (existing) {
    throw new ApiError(409, "Email already in use");
  }

  const hashedPassword = await bcrypt.hash(String(password), 12);
  const user = await User.create({
    firstName,
    lastName,
    email: normalizedEmail,
    password: hashedPassword,
    role: normalizedRole,
  });

  const accessToken = signAccessToken(String(user._id), user.role as UserRole);
  return res.status(201).json(
    new ApiResponse({
      message: "Registered successfully",
      data: {
        user: {
          id: user._id,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          role: user.role,
        },
        accessToken,
      },
    }),
  );
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body ?? {};

  if (!email || !password) {
    throw new ApiError(400, "Missing email or password");
  }

  const normalizedEmail = String(email).toLowerCase();
  const user = await User.findOne({ email: normalizedEmail }).select("+password +role");
  if (!user) {
    throw new ApiError(401, "Invalid credentials");
  }

  const ok = await bcrypt.compare(String(password), user.password);
  if (!ok) {
    throw new ApiError(401, "Invalid credentials");
  }

  const accessToken = signAccessToken(String(user._id), user.role as UserRole);
  return res.status(200).json(
    new ApiResponse({
      message: "Logged in successfully",
      data: {
        user: {
          id: user._id,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          role: user.role,
        },
        accessToken,
      },
    }),
  );
});