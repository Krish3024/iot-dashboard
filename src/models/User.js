// src/models/User.js
import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
});

// Only create model if it doesn't exist (to avoid OverwriteModelError)
export const User = mongoose.models.User || mongoose.model("User", UserSchema);
