import { body, param } from "express-validator";

export const createPreapprovedValidator = [
  body("visitor").isMongoId().withMessage("Visitor ID is required"),
  body("department").isMongoId().withMessage("Department is required"),
  body("purpose").notEmpty().withMessage("Purpose is required"),
  body("validFrom").isISO8601().withMessage("ValidFrom date required"),
  body("validTo").isISO8601().withMessage("ValidTo date required"),
];

export const updateStatusValidator = [
  param("id").isMongoId(),
  body("status").isIn(["PENDING", "APPROVED", "REJECTED", "CANCELLED"]),
];

export const deleteValidator = [
  param("id").isMongoId().withMessage("Invalid request ID"),
];
