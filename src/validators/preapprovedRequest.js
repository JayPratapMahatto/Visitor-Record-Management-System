import { body, param } from "express-validator";

export const createPreapprovedValidator = [
  body("visitorName").notEmpty(),
  body("phone").notEmpty(),
  body("department").isMongoId(),
  body("purpose").notEmpty(),
  body("validFrom").isISO8601(),
  body("validTo").isISO8601(),
];

export const updateStatusValidator = [
  param("id").isMongoId(),
  body("status").isIn([
    "PENDING",
    "CONFIRMED",
    "VERIFIED",
    "APPROVED",
    "REJECTED",
    "CANCELLED",
  ]),
];
