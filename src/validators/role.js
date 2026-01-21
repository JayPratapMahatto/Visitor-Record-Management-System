import { body } from "express-validator";

export const createRoleValidator = [
  body("name").notEmpty(),
  body("code").notEmpty(),
];