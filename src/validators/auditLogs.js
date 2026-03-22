import { query } from "express-validator";
import validate from "../middlewares/data-validation-middleware.js";
import { AUDIT_ACTIONS } from "../models/auditLog.js";

export const listAuditLogsValidator = [
  query("page").optional().isInt({ min: 1 }).toInt(),
  query("limit").optional().isInt({ min: 1, max: 200 }).toInt(),
  query("entityName").optional().isString().trim(),
  query("entityId").optional().isString().trim(),
  query("action").optional().isIn(AUDIT_ACTIONS),
  query("dateFrom").optional().isISO8601().toDate(),
  query("dateTo").optional().isISO8601().toDate(),
  validate,
];

