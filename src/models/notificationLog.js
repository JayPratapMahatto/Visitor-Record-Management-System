import { Schema, model } from "mongoose";

export const NOTIFICATION_TYPES = Object.freeze([
  "SMS",
  "EMAIL",
  "DESKTOP",
  "MOBILE",
]);

export const NOTIFICATION_STATUSES = Object.freeze([
  "PENDING",
  "SENT",
  "FAILED",
]);

const notificationLogSchema = new Schema(
  {
    notificationType: {
      type: String,
      enum: NOTIFICATION_TYPES,
      required: true,
    },
    channelAddress: {
      type: String,
      trim: true,
      maxlength: 255,
    },
    messageTitle: {
      type: String,
      trim: true,
      maxlength: 255,
    },
    messageBody: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: NOTIFICATION_STATUSES,
      default: "PENDING",
    },
    errorMessage: {
      type: String,
      trim: true,
    },
    visit: {
      type: Schema.Types.ObjectId,
      ref: "Visit",
    },
    preapprovedRequest: {
      type: Schema.Types.ObjectId,
      ref: "PreapprovedRequest",
    },
    sentBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
    sentAt: {
      type: Date,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

notificationLogSchema.index({ notificationType: 1, status: 1 });
notificationLogSchema.index({ visit: 1 });
notificationLogSchema.index({ preapprovedRequest: 1 });

const NotificationLog = model("NotificationLog", notificationLogSchema);

export default NotificationLog;

