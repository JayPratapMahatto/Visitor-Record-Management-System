import { body, param } from "express-validator";
import validate from "../middlewares/data-validation-middleware.js";

export const createGateValidator = [
  body("name")
    .isString()
    .trim()
    .notEmpty()
    .isLength({ max: 100 })
    .withMessage("Name is required and must be at most 100 characters long."),
  body("location")
    .isString()
    .trim()
    .notEmpty()
    .isLength({ max: 200 })
    .withMessage(
      "Location is required and must be at most 200 characters long."
    ),
  body("description")
    .optional()
    .isString()
    .trim()
    .isLength({ max: 500 })
    .withMessage("Description must be a string with max length 500."),
  body("isActive")
    .optional()
    .isBoolean()
    .withMessage("isActive must be a boolean."),
  validate,
];

export const updateGateValidator = [
  param("id").isMongoId().withMessage("Invalid gate id."),
  body("name")
    .optional()
    .isString()
    .trim()
    .notEmpty()
    .isLength({ max: 100 })
    .withMessage("Name must be at most 100 characters long."),
  body("location")
    .optional()
    .isString()
    .trim()
    .notEmpty()
    .isLength({ max: 200 })
    .withMessage("Location must be at most 200 characters long."),
  body("description")
    .optional()
    .isString()
    .trim()
    .isLength({ max: 500 })
    .withMessage("Description must be a string with max length 500."),
  body("isActive")
    .optional()
    .isBoolean()
    .withMessage("isActive must be a boolean."),
  validate,
];

