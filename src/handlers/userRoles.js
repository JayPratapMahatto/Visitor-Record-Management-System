import { Router } from "express";
import * as service from "../services/userRole.service.js";
import { assignRoleValidator } from "../validators/userRole.js";
import { validate } from "../middlewares/validate.js";
import { authenticateJWT } from "../middlewares/auth.js";
import { authorizeRoles } from "../middlewares/authorize.js";

const router = Router();

/**
 * Assign one or more roles to a user
 * ACCESS: SUPER_ADMIN, ADMIN
 */
router.post(
  "/assign",
  authenticateJWT,
  authorizeRoles("SUPER_ADMIN", "ADMIN"),
  assignRoleValidator,
  validate,
  async (req, res, next) => {
    try {
      const { userId, roles } = req.body; // roles = array of role codes
      const assignedRoles = [];

      for (const roleCode of roles) {
        try {
          const data = await service.assignRoleToUser(userId, roleCode);
          assignedRoles.push({
            role: roleCode,
            status: "assigned",
            data,
          });
        } catch (err) {
          // skip duplicate role or invalid role
          assignedRoles.push({
            role: roleCode,
            status: "skipped",
            error: err.message,
          });
        }
      }

      res.status(201).json({
        success: true,
        message: "Role assignment completed",
        data: assignedRoles,
      });
    } catch (err) {
      next(err);
    }
  }
);

/**
 * Get roles of a user
 * ACCESS: Authenticated users
 */
router.get(
  "/:userId",
  authenticateJWT,
  async (req, res, next) => {
    try {
      const roles = await service.getUserRoles(req.params.userId);
      res.json({ success: true, data: roles });
    } catch (err) {
      next(err);
    }
  }
);

export default router;