import { body } from "express-validator";
import Gate from "../models/gates.js";
import validate from "../middlewares/data-validation-middleware.js";

export const createGateValidator = [
  body("name")
    .notEmpty()
    .withMessage("Name is required")
    .trim()
    .custom(async (value) => {
      const gate = await Gate.findOne({ name: value });
      if (gate) {
        throw new Error("Name must be unique");
      }
      return true;
    }),
  body("location").notEmpty().withMessage("Location is required").trim(),
  body("description").optional().trim(),
  body("isActive")
    .optional()
    .isBoolean()
    .withMessage("Is active must be a boolean")
    .default(true),
  validate,
];

export const updateGateValidator = [
  body("name")
    .optional()
    .trim()
    .custom(async (value, { req }) => {
      const gate = await Gate.findOne({
        name: value,
        _id: { $ne: req.params.id },
      });
      if (gate) {
        throw new Error("Name must be unique");
      }
      return true;
    }),
  body("location").optional().trim(),
  body("description").optional().trim(),
  body("isActive")
    .optional()
    .isBoolean()
    .withMessage("Is active must be a boolean")
    .default(true),
  validate,
];
