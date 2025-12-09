import { validationResult } from "express-validator";
import ValidationError from "../errors/validation-error.js";

const validate = async (req, _, next) => {
  const result = validationResult(req);
  if (!result.isEmpty()) {
    return next(new ValidationError(result.array()));
  }
  return next();
};

export default validate;
