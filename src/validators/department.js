import { body } from "express-validator";
import Department from "../models/department.js";
import validate from "../middlewares/data-validation-middleware.js";

export const createDepartmentValidator = [
  body("name_en")
    .notEmpty()
    .withMessage("English name is required")
    .trim()
    .custom(async (value) => {
      const dept = await Department.findOne({ name_en: value });
      if (dept) throw new Error("English name must be unique");
      return true;
    }),
  body("name_np").optional().trim(),
  body("code").optional().trim(),
  body("description").optional().trim(),
  body("isActive").optional().isBoolean().withMessage("isActive must be boolean").default(true),
  validate,
];

export const updateDepartmentValidator = [
  body("name_en")
    .optional()
    .trim()
    .custom(async (value, { req }) => {
      const dept = await Department.findOne({
        name_en: value,
        _id: { $ne: req.params.id },
      });
      if (dept) throw new Error("English name must be unique");
      return true;
    }),

  body("name_np")
    .optional()
    .trim(),

  body("code")
    .optional()
    .trim(),

  body("description")
    .optional()
    .trim(),

  body("isActive")
    .optional()
    .isBoolean()
    .withMessage("isActive must be boolean"),

  validate,
];
