import { body, param, query } from "express-validator";
import validate from "../middlewares/data-validation-middleware.js";

export const listGatePassesValidator = [
  query("page").optional().isInt({ min: 1 }).toInt(),
  query("limit").optional().isInt({ min: 1, max: 100 }).toInt(),
  query("visit").optional().isMongoId(),
  query("department").optional().isMongoId(),
  query("authorizedPerson").optional().isMongoId(),
  validate,
];

export const createGatePassValidator = [
  body("visit").isMongoId().withMessage("Visit is required."),
  body("passNumber")
    .isString()
    .trim()
    .notEmpty()
    .isLength({ max: 100 })
    .withMessage("Pass number is required and must be at most 100 characters."),
  body("qrCodeValue").optional().isString().trim().isLength({ max: 255 }),
  body("department").isMongoId().withMessage("Department is required."),
  body("authorizedPerson").isMongoId().withMessage("Authorized person is required."),
  body("validFrom").isISO8601().toDate(),
  body("validTo").isISO8601().toDate(),
  validate,
];

export const updateGatePassValidator = [
  param("id").isMongoId().withMessage("Invalid gate pass id."),
  body("qrCodeValue").optional().isString().trim().isLength({ max: 255 }),
  body("validFrom").optional().isISO8601().toDate(),
  body("validTo").optional().isISO8601().toDate(),
  body("printedAt").optional().isISO8601().toDate(),
  body("printedBy").optional().isMongoId(),
  validate,
];

