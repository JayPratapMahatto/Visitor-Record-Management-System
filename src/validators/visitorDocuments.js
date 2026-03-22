import { body, param, query } from "express-validator";
import validate from "../middlewares/data-validation-middleware.js";
import { DOCUMENT_TYPES } from "../models/visitorDocument.js";

export const listVisitorDocumentsValidator = [
  query("page").optional().isInt({ min: 1 }).toInt(),
  query("limit").optional().isInt({ min: 1, max: 100 }).toInt(),
  query("visitor").optional().isMongoId(),
  query("documentType").optional().isIn(DOCUMENT_TYPES),
  query("verified").optional().isBoolean().toBoolean(),
  validate,
];

export const createVisitorDocumentValidator = [
  body("visitor").isMongoId().withMessage("Visitor is required."),
  body("documentType").isIn(DOCUMENT_TYPES),
  body("documentNumber")
    .isString()
    .trim()
    .notEmpty()
    .isLength({ max: 150 }),
  body("filePath").optional().isString().trim().isLength({ max: 255 }),
  validate,
];

export const updateVisitorDocumentValidator = [
  param("id").isMongoId().withMessage("Invalid visitor document id."),
  body("documentType").optional().isIn(DOCUMENT_TYPES),
  body("documentNumber").optional().isString().trim().isLength({ max: 150 }),
  body("filePath").optional().isString().trim().isLength({ max: 255 }),
  body("verified").optional().isBoolean(),
  body("verifiedAt").optional().isISO8601().toDate(),
  body("verifiedBy").optional().isMongoId(),
  validate,
];

