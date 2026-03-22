import { body, param, query } from "express-validator";
import validate from "../middlewares/data-validation-middleware.js";

export const listVisitRoutesValidator = [
  query("page").optional().isInt({ min: 1 }).toInt(),
  query("limit").optional().isInt({ min: 1, max: 100 }).toInt(),
  query("visit").optional().isMongoId(),
  query("fromDepartment").optional().isMongoId(),
  query("toDepartment").optional().isMongoId(),
  query("status").optional().isString().trim(),
  validate,
];

export const createVisitRouteValidator = [
  body("visit").isMongoId().withMessage("Visit is required."),
  body("fromDepartment").optional().isMongoId(),
  body("toDepartment").isMongoId().withMessage("Destination department is required."),
  body("status").optional().isString().trim(),
  body("serviceCompleted").optional().isBoolean(),
  body("handledByUser").optional().isMongoId(),
  validate,
];

export const updateVisitRouteValidator = [
  param("id").isMongoId().withMessage("Invalid visit route id."),
  body("fromDepartment").optional().isMongoId(),
  body("toDepartment").optional().isMongoId(),
  body("status").optional().isString().trim(),
  body("serviceCompleted").optional().isBoolean(),
  body("handledByUser").optional().isMongoId(),
  validate,
];

