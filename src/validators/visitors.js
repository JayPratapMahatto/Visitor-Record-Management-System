import { body } from "express-validator";

export const createVisitorValidator = [
  body("first_name").notEmpty().withMessage("Firstname is required").trim(),
  body("last_name").notEmpty().withMessage("Firstname is required").trim(),
  body("address").notEmpty().withMessage("Address is required").trim(),
  body("phone")
    .notEmpty()
    .withMessage("Phone is required")
    .trim()
    .isLength({ min: 10, max: 10 })
    .withMessage("Phone number must be exactly 10 digits")
    .isNumeric()
    .withMessage("Phone must contain only numbers"),

  body("visitor_type")
    .notEmpty()
    .withMessage("Visitor type is required")
    .isIn(["CITIZEN", "VENDOR", "CONTRACTOR", "NGO", "POLICE", "OTHER"])
    .trim(),
];

export const updateVisitorValidator = [
  body("first_name").optional().trim(),
  body("last_name").optional().trim(),
  body("address").optional().trim(),
  body("phone").optional().trim(),
  body("visitor_type").optional().trim(),
];
