import { body, param } from "express-validator";

export const createUserValidator = [
  body("name").notEmpty().withMessage("Name is required"),
  body("email").isEmail().withMessage("Valid email required"),
  body("username").notEmpty().withMessage("Username required"),
  body("password").isLength({ min: 6 }).withMessage("Password min 6 chars"),
];

export const loginValidator = [
  body("email").isEmail(),
  body("password").notEmpty(),
];

export const userIdValidator = [
  param("id").isMongoId().withMessage("Invalid user id"),
];