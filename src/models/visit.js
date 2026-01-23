import { Schema, model } from "mongoose";

const VisitSchema = new Schema(
  {
    visitor: {
      type: Schema.Types.ObjectId,
      ref: "Visitor",
      required: true,
    },
    department: {
      type: Schema.Types.ObjectId,
      ref: "Department",
      required: true,
    },
    preapprovedRequest: {
      type: Schema.Types.ObjectId,
      ref: "PreapprovedRequest",
    },
    purpose: {
      type: String,
      required: true,
    },
    gate: {
      type: Schema.Types.ObjectId,
      ref: "Gate",
    },
    status: {
      type: String,
      enum: ["PENDING", "IN_PROGRESS", "COMPLETED", "CANCELLED"],
      default: "PENDING",
    },
    checkInTime: Date,
    checkOutTime: Date,
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    updatedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

export default model("Visit", VisitSchema);