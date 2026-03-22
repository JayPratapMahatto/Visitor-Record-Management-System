import { body, param, query } from "express-validator";
import validate from "../middlewares/data-validation-middleware.js";
import { VISITOR_TYPES } from "../models/visitors.js";

export const listVisitorsValidator = [
  query("page").optional().isInt({ min: 1 }).toInt(),
  query("limit").optional().isInt({ min: 1, max: 100 }).toInt(),
  query("sortBy").optional().isString().trim(),
  query("sortOrder").optional().isInt({ min: -1, max: 1 }).toInt(),
  query("visitorType").optional().isIn(VISITOR_TYPES),
  query("phone").optional().isString().trim(),
  query("search").optional().isString().trim(),
  validate,
];

export const createVisitorValidator = [
  body("firstName")
    .isString()
    .trim()
    .notEmpty()
    .isLength({ max: 100 })
    .withMessage("First name is required and must be at most 100 characters."),
  body("lastName")
    .isString()
    .trim()
    .notEmpty()
    .isLength({ max: 100 })
    .withMessage("Last name is required and must be at most 100 characters."),
  body("address").optional().isString().trim(),
  body("phone")
    .isString()
    .trim()
    .notEmpty()
    .isLength({ max: 30 })
    .withMessage("Phone is required and must be at most 30 characters."),
  body("visitorType")
    .optional()
    .isIn(VISITOR_TYPES)
    .withMessage("Invalid visitor type."),
  validate,
];

export const updateVisitorValidator = [
  param("id").isMongoId().withMessage("Invalid visitor id."),
  body("firstName").optional().isString().trim().isLength({ max: 100 }),
  body("lastName").optional().isString().trim().isLength({ max: 100 }),
  body("address").optional().isString().trim(),
  body("phone").optional().isString().trim().isLength({ max: 30 }),
  body("visitorType")
    .optional()
    .isIn(VISITOR_TYPES)
    .withMessage("Invalid visitor type."),
  validate,
];

