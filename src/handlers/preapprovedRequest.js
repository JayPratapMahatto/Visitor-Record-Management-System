import { Router } from "express";
import * as service from "../services/preapprovedRequest.js";
import {
  createPreapprovedValidator,
  updateStatusValidator,
  deleteValidator,
} from "../validators/preapprovedRequest.js";
import { validate } from "../middlewares/validate.js";
import { authenticateJWT } from "../middlewares/auth.js";
import { authorizeRoles } from "../middlewares/authorize.js";

const router = Router();


router.post(
  "/",
  authenticateJWT,
  authorizeRoles("ADMIN", "DEPARTMENT_OFFICER","VISITOR"),
  createPreapprovedValidator,
  validate,
  async (req, res, next) => {
    try {
      const data = await service.create(req.body);
      res.status(201).json({ success: true, data });
    } catch (err) {
      next(err);
    }
  }
);


router.get(
  "/",
  authenticateJWT,
  authorizeRoles("ADMIN", "DEPARTMENT_OFFICER", "SECURITY_SUPERVISOR"),
  async (req, res, next) => {
    try {
      const data = await service.getAll();
      res.json({ success: true, data });
    } catch (err) {
      next(err);
    }
  }
);


router.get("/:id", authenticateJWT, async (req, res, next) => {
  try {
    const data = await service.getById(req.params.id);
    if (!data)
      return res.status(404).json({ success: false, message: "Not found" });
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
});


router.patch(
  "/:id/status",
  authenticateJWT,
  authorizeRoles("ADMIN", "SECURITY_SUPERVISOR"),
  updateStatusValidator,
  validate,
  async (req, res, next) => {
    try {
      const { status, remarks } = req.body;
      const updated = await service.updateStatus(req.params.id, status, remarks, req.user._id);
      res.json({ success: true, data: updated });
    } catch (err) {
      next(err);
    }
  }
);


router.patch(
  "/:id/purpose",
  authenticateJWT,
  authorizeRoles("ADMIN", "DEPARTMENT_OFFICER"),
  async (req, res, next) => {
    try {
      const { purpose } = req.body;
      const updated = await service.updatePurpose(req.params.id, purpose, req.user._id);
      res.json({ success: true, data: updated });
    } catch (err) {
      next(err);
    }
  }
);


router.delete(
  "/:id",
  authenticateJWT,
  authorizeRoles("ADMIN"),
  deleteValidator,
  validate,
  async (req, res, next) => {
    try {
      const deleted = await service.deleteById(req.params.id);
      if (!deleted)
        return res.status(404).json({ success: false, message: "Not found" });
      res.json({ success: true, message: "Preapproved request deleted successfully" });
    } catch (err) {
      next(err);
    }
  }
);

export default router;
