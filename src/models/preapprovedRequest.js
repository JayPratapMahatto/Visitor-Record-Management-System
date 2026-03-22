import { Schema, model } from "mongoose";

export const APPROVAL_STATUSES = Object.freeze([
  "PENDING",
  "APPROVED",
  "REJECTED",
  "CANCELLED",
]);

const preapprovedRequestSchema = new Schema(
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
    purposeOfVisit: {
      type: String,
      trim: true,
    },
    requestedDate: {
      type: Date,
      required: true,
    },
    timeFrom: {
      type: String,
    },
    timeTo: {
      type: String,
    },
    status: {
      type: String,
      enum: APPROVAL_STATUSES,
      default: "PENDING",
    },
    remarks: {
      type: String,
      trim: true,
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    approvedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
    approvedAt: {
      type: Date,
    },
    rejectedReason: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

preapprovedRequestSchema.index({ visitor: 1, requestedDate: 1 });
preapprovedRequestSchema.index({ department: 1, requestedDate: 1 });
preapprovedRequestSchema.index({ status: 1, requestedDate: -1 });

const PreapprovedRequest = model(
  "PreapprovedRequest",
  preapprovedRequestSchema
);

export default PreapprovedRequest;

