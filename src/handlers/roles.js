import { Router } from "express";
import * as service from "../services/role.service.js";
import { createRoleValidator } from "../validators/role.js";
import { authenticateJWT } from "../middlewares/auth.js";
import { authorizeRoles } from "../middlewares/authorize.js";
import { validate } from "../middlewares/validate.js";

const router = Router();


router.post(
  "/",
  authenticateJWT,
  authorizeRoles("SUPER_ADMIN", "ADMIN"),
  createRoleValidator,
  validate,
  async (req, res, next) => {
    try {
      const role = await service.createRole(req.body);
      res.status(201).json({ success: true, data: role });
    } catch (err) {
      next(err);
    }
  }
);

router.get(
  "/",
  authenticateJWT,
  authorizeRoles("SUPER_ADMIN", "ADMIN", "DEPARTMENT_OFFICER"),
  async (req, res, next) => {
    try {
      const roles = await service.getAllRoles();
      res.json({ success: true, data: roles });
    } catch (err) {
      next(err);
    }
  }
);

export default router;
