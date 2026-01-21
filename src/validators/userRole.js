import { body } from "express-validator";

export const assignRoleValidator = [
  body("userId")
    .notEmpty()
    .isMongoId()
    .withMessage("Invalid userId"),

  body("roles")
    .isArray({ min: 1 })
    .withMessage("Roles must be an array with at least one role"),

  body("roles.*")
    .isIn([
      "SUPER_ADMIN",
      "ADMIN",
      "GATE_OPERATOR",
      "DEPARTMENT_OFFICER",
      "SECURITY_SUPERVISOR"
    ])
    .withMessage("Invalid role value"),
];