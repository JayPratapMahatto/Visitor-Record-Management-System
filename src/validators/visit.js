import { body, param } from "express-validator";

export const createVisitValidator = [
  body("visitor").isMongoId().withMessage("Visitor is required"),
  body("department").isMongoId().withMessage("Department is required"),
  body("purpose").notEmpty().withMessage("Purpose is required"),
  body("gate").optional().isMongoId(),
  body("preapprovedRequest").optional().isMongoId(),
];

export const checkInValidator = [
  param("id").isMongoId().withMessage("Invalid visit ID"),
];

export const checkOutValidator = [
  param("id").isMongoId().withMessage("Invalid visit ID"),
];