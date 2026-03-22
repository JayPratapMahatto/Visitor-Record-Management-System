import { Schema, model } from "mongoose";

export const AUDIT_ACTIONS = Object.freeze([
  "CREATE",
  "UPDATE",
  "DELETE",
  "CHECK_IN",
  "CHECK_OUT",
  "APPROVE",
  "REJECT",
  "LOGIN",
  "OTHER",
]);

const auditLogSchema = new Schema(
  {
    entityName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },
    entityId: {
      type: Schema.Types.Mixed,
      required: true,
    },
    action: {
      type: String,
      enum: AUDIT_ACTIONS,
      required: true,
    },
    oldValues: {
      type: Schema.Types.Mixed,
    },
    newValues: {
      type: Schema.Types.Mixed,
    },
    performedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
    performedAt: {
      type: Date,
      default: Date.now,
    },
    sourceIp: {
      type: String,
      trim: true,
      maxlength: 50,
    },
  },
  {
    timestamps: false,
  }
);

auditLogSchema.index({ entityName: 1, entityId: 1, performedAt: -1 });

const AuditLog = model("AuditLog", auditLogSchema);

export default AuditLog;

