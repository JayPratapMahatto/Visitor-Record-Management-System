import { Schema, model } from "mongoose";

const userRoleSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    role: {
      type: Schema.Types.ObjectId,
      ref: "Role",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// prevent duplicate role assignment
userRoleSchema.index({ user: 1, role: 1 }, { unique: true });

const UserRole = model("UserRole", userRoleSchema);
export default UserRole;