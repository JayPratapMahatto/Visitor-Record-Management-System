import { body, param, query } from "express-validator";
import validate from "../middlewares/data-validation-middleware.js";
import { APPROVAL_STATUSES } from "../models/preapprovedRequest.js";

export const listPreapprovedRequestsValidator = [
  query("page").optional().isInt({ min: 1 }).toInt(),
  query("limit").optional().isInt({ min: 1, max: 100 }).toInt(),
  query("sortBy").optional().isString().trim(),
  query("sortOrder").optional().isInt({ min: -1, max: 1 }).toInt(),
  query("status").optional().isIn(APPROVAL_STATUSES),
  query("department").optional().isMongoId(),
  query("visitor").optional().isMongoId(),
  query("officer").optional().isMongoId(),
  query("dateFrom").optional().isISO8601().toDate(),
  query("dateTo").optional().isISO8601().toDate(),
  validate,
];

export const createPreapprovedRequestValidator = [
  body("visitor").isMongoId().withMessage("Visitor is required."),
  body("department").isMongoId().withMessage("Department is required."),
  body("officer").isMongoId().withMessage("Officer is required."),
  body("purposeOfVisit").optional().isString().trim(),
  body("requestedDate").isISO8601().toDate(),
  body("timeFrom").optional().isString().trim(),
  body("timeTo").optional().isString().trim(),
  body("status").optional().isIn(APPROVAL_STATUSES),
  body("remarks").optional().isString().trim(),
  validate,
];

export const updatePreapprovedRequestValidator = [
  param("id").isMongoId().withMessage("Invalid pre-approved request id."),
  body("purposeOfVisit").optional().isString().trim(),
  body("requestedDate").optional().isISO8601().toDate(),
  body("timeFrom").optional().isString().trim(),
  body("timeTo").optional().isString().trim(),
  body("remarks").optional().isString().trim(),
  validate,
];

export const updatePreapprovedStatusValidator = [
  param("id").isMongoId().withMessage("Invalid pre-approved request id."),
  body("status").isIn(APPROVAL_STATUSES),
  body("remarks").optional().isString().trim(),
  body("rejectedReason").optional().isString().trim(),
  validate,
];

