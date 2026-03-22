import { query } from "express-validator";
import validate from "../middlewares/data-validation-middleware.js";
import {
  NOTIFICATION_TYPES,
  NOTIFICATION_STATUSES,
} from "../models/notificationLog.js";

export const listNotificationLogsValidator = [
  query("page").optional().isInt({ min: 1 }).toInt(),
  query("limit").optional().isInt({ min: 1, max: 200 }).toInt(),
  query("notificationType").optional().isIn(NOTIFICATION_TYPES),
  query("status").optional().isIn(NOTIFICATION_STATUSES),
  query("visit").optional().isMongoId(),
  query("preapprovedRequest").optional().isMongoId(),
  validate,
];

