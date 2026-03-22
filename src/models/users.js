import { Schema, model } from "mongoose";

const userSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 150,
      unique: true,
    },
    phone: {
      type: String,
      trim: true,
      maxlength: 30,
    },
    department: {
      type: Schema.Types.ObjectId,
      ref: "Department",
    },
    username: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
      unique: true,
    },
    passwordHash: {
      type: String,
      required: true,
      maxlength: 255,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    locale: {
      type: String,
      trim: true,
      maxlength: 10,
      default: "en",
    },
  },
  {
    timestamps: true,
  }
);

// Only keep indexes that are not already defined
userSchema.index({ department: 1 });

const User = model("User", userSchema);

export default User;