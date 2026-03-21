import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
        minlength: [3, "Name must be at least 3 characters long"],
        maxlength: [30, "Name must be less than 30 characters long"],
        trim: true,
        lowercase: true,     
    },
    lastName: {
        type: String,
        required: true,
        minlength: [3, "Name must be at least 3 characters long"],
        maxlength: [30, "Name must be less than 30 characters long"],
        trim: true,
        lowercase: true,     
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        trim: true,
        lowercase: true,
        index: true,
        validate: {
            validator: function (value: string) {
                return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
            },
            message: "Invalid email address",
        },
    },
    password: {
        type: String,
        required: true,
        minlength: [8, "Password must be at least 8 characters long"],
        trim: true,   
        select: false,
    },
    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user",
        required: true,
        lowercase: true,
        trim: true,
    },
}, { timestamps: true });   

const User = mongoose.model("User", userSchema);

export default User;