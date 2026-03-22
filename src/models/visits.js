import { Schema, model } from "mongoose";

export const VISIT_STATUSES = Object.freeze([
  "PENDING",
  "IN_PROGRESS",
  "COMPLETED",
  "CANCELLED",
]);

const visitSchema = new Schema(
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
    officer: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    gate: {
      type: Schema.Types.ObjectId,
      ref: "Gate",
      required: true,
    },
    preapprovedRequest: {
      type: Schema.Types.ObjectId,
      ref: "PreapprovedRequest",
    },
    purposeOfVisit: {
      type: String,
      trim: true,
    },
    tokenNumber: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
      unique: true,
    },
    qrCodeValue: {
      type: String,
      trim: true,
      maxlength: 255,
    },
    status: {
      type: String,
      enum: VISIT_STATUSES,
      default: "PENDING",
    },
    checkInTime: {
      type: Date,
    },
    checkOutTime: {
      type: Date,
    },
    isOverdue: {
      type: Boolean,
      default: false,
    },
    completedFlag: {
      type: Boolean,
      default: false,
    },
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
  {
    timestamps: true,
  }
);

visitSchema.index({ visitor: 1 });
visitSchema.index({ department: 1 });
visitSchema.index({ gate: 1 });
visitSchema.index({ checkInTime: 1 });
visitSchema.index({ status: 1 });

const Visit = model("Visit", visitSchema);

export default Visit;

