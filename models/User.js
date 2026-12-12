
import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    phone: {
      type: String,
      trim: true,
    },

    passwordHash: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: ["citizen", "admin"],
      default: "citizen",
      required: true,
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    sessionVersion: {
      type: Number,
      default: 0,
      required: true,
      min: 0,
    },

    preferredLanguage: {
      type: String,
      enum: ["en", "or"],
      default: "en",
      required: true,
    },

    district: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

userSchema.index({ role: 1 });
userSchema.index({ isActive: 1 });

const User =
  mongoose.models.User || mongoose.model("User", userSchema);

export default User;
