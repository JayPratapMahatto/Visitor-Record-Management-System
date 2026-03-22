import { body, param, query } from "express-validator";
import validate from "../middlewares/data-validation-middleware.js";

export const listDepartmentsValidator = [
  query("page").optional().isInt({ min: 1 }).toInt(),
  query("limit").optional().isInt({ min: 1, max: 100 }).toInt(),
  query("sortBy").optional().isString().trim(),
  query("sortOrder").optional().isInt({ min: -1, max: 1 }).toInt(),
  query("search").optional().isString().trim(),
  validate,
];

export const createDepartmentValidator = [
  body("nameEn")
    .isString()
    .trim()
    .notEmpty()
    .isLength({ max: 150 })
    .withMessage("English name is required and must be at most 150 characters."),
  body("nameNp").optional().isString().trim().isLength({ max: 150 }),
  body("code")
    .isString()
    .trim()
    .notEmpty()
    .isLength({ max: 50 })
    .withMessage("Code is required and must be at most 50 characters."),
  body("description").optional().isString().trim(),
  validate,
];

export const updateDepartmentValidator = [
  param("id").isMongoId().withMessage("Invalid department id."),
  body("nameEn").optional().isString().trim().isLength({ max: 150 }),
  body("nameNp").optional().isString().trim().isLength({ max: 150 }),
  body("code").optional().isString().trim().isLength({ max: 50 }),
  body("description").optional().isString().trim(),
  validate,
];

