import { body, param, query } from "express-validator";
import validate from "../middlewares/data-validation-middleware.js";

export const listWatchlistEntriesValidator = [
  query("page").optional().isInt({ min: 1 }).toInt(),
  query("limit").optional().isInt({ min: 1, max: 100 }).toInt(),
  query("fullName").optional().isString().trim(),
  query("citizenshipNo").optional().isString().trim(),
  query("isActive").optional().isBoolean().toBoolean(),
  validate,
];

export const createWatchlistEntryValidator = [
  body("fullName")
    .isString()
    .trim()
    .notEmpty()
    .isLength({ max: 200 }),
  body("citizenshipNo").optional().isString().trim().isLength({ max: 100 }),
  body("reason").optional().isString().trim(),
  body("isActive").optional().isBoolean(),
  validate,
];

export const updateWatchlistEntryValidator = [
  param("id").isMongoId().withMessage("Invalid watchlist entry id."),
  body("fullName").optional().isString().trim().isLength({ max: 200 }),
  body("citizenshipNo").optional().isString().trim().isLength({ max: 100 }),
  body("reason").optional().isString().trim(),
  body("isActive").optional().isBoolean(),
  validate,
];

