import { body, param, query } from "express-validator";
import validate from "../middlewares/data-validation-middleware.js";
import { VISIT_STATUSES } from "../models/visits.js";

export const listVisitsValidator = [
  query("page").optional().isInt({ min: 1 }).toInt(),
  query("limit").optional().isInt({ min: 1, max: 100 }).toInt(),
  query("sortBy").optional().isString().trim(),
  query("sortOrder").optional().isInt({ min: -1, max: 1 }).toInt(),
  query("status").optional().isIn(VISIT_STATUSES),
  query("department").optional().isMongoId(),
  query("gate").optional().isMongoId(),
  query("visitor").optional().isMongoId(),
  query("dateFrom").optional().isISO8601().toDate(),
  query("dateTo").optional().isISO8601().toDate(),
  validate,
];

export const createVisitValidator = [
  body("visitor").isMongoId().withMessage("Visitor is required."),
  body("department").isMongoId().withMessage("Department is required."),
  body("officer").isMongoId().withMessage("Officer is required."),
  body("gate").isMongoId().withMessage("Gate is required."),
  body("preapprovedRequest").optional().isMongoId(),
  body("purposeOfVisit").optional().isString().trim(),
  validate,
];

export const updateVisitValidator = [
  param("id").isMongoId().withMessage("Invalid visit id."),
  body("department").optional().isMongoId(),
  body("officer").optional().isMongoId(),
  body("gate").optional().isMongoId(),
  body("purposeOfVisit").optional().isString().trim(),
  body("status").optional().isIn(VISIT_STATUSES),
  validate,
];

export const visitIdParamValidator = [
  param("id").isMongoId().withMessage("Invalid visit id."),
  validate,
];

