import { Router } from "express";
import * as service from "../services/user.service.js";
import {
  createUserValidator,
  loginValidator,
  userIdValidator,
} from "../validators/user.js";
import { authenticateJWT } from "../middlewares/auth.js";
import { authorizeRoles } from "../middlewares/authorize.js";
import { validate } from "../middlewares/validate.js";
const router = Router();

router.post(
  "/",
  createUserValidator,validate,
  async (req, res, next) => {
    try {
      const user = await service.createUser(req.body);
      res.status(201).json({ success: true, data: user });
    } catch (err) {
      next(err);
    }
  }
);

router.post("/login", loginValidator,validate, async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await service.loginUser(email, password);

    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid credentials" });
    }

    res.json({
      success: true,
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        username: user.username,
        phone: user.phone,
        department: user.department,
        locale: user.locale,
        isActive: user.isActive,
        roles: user.roles,
        token: user.token,
      },
    });
  } catch (err) {
    next(err);
  }
});

router.get(
  "/",
  authenticateJWT,
  authorizeRoles("SUPER_ADMIN", "ADMIN","DEPARTMENT_OFFICER","SECURITY_SUPERVISOR","GATE_OPERATOR"),
  async (req, res, next) => {
    try {
      const users = await service.getAllUsers();
      res.json({ success: true, data: users });
    } catch (err) {
      next(err);
    }
  }
);

router.get(
  "/:id",
  authenticateJWT,
  userIdValidator,
  async (req, res, next) => {
    try {
      const isSelf = req.user.id === req.params.id;
      const isAdmin = req.user.roles?.some((r) =>
        ["SUPER_ADMIN", "ADMIN","DEPARTMENT_OFFICER","SECURITY_SUPERVISOR","GATE_OPERATOR"].includes(r)
      );

      if (!isSelf && !isAdmin) {
        return res.status(403).json({
          success: false,
          message: "Access denied",
        });
      }

      const user = await service.getUserById(req.params.id);
      if (!user) {
        return res
          .status(404)
          .json({ success: false, message: "User not found" });
      }

      res.json({ success: true, data: user });
    } catch (err) {
      next(err);
    }
  }
);

router.delete(
  "/:id",
  authenticateJWT,
  authorizeRoles("SUPER_ADMIN", "ADMIN"),
  userIdValidator,
  async (req, res, next) => {
    try {
      const deletedUser = await service.deleteUserById(req.params.id);

      if (!deletedUser) {
        return res
          .status(404)
          .json({ success: false, message: "User not found" });
      }

      res.json({
        success: true,
        message: "User deleted successfully",
      });
    } catch (err) {
      next(err);
    }
  }
);

export default router;