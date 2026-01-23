import { Router } from "express";
import { authenticateJWT } from "../middlewares/auth.js";
import { authorizeRoles } from "../middlewares/authorize.js";
import { validate } from "../middlewares/validate.js";

import {
  createVisit,
  checkInVisit,
  checkOutVisit,
  getActiveVisits,
  getAllVisits,
} from "../services/visit.service.js";

import {
  createVisitValidator,
  checkInValidator,
  checkOutValidator,
} from "../validators/visit.js";

const router = Router();

router.post(
  "/",
  authenticateJWT,
  authorizeRoles("GATE_OPERATOR", "ADMIN"),
  createVisitValidator,
  validate,
  async (req, res, next) => {
    try {
      const visit = await createVisit(req.body, req.user._id);
      res.status(201).json({ success: true, data: visit });
    } catch (err) {
      next(err);
    }
  }
);

router.get(
  "/",
  authenticateJWT,
  authorizeRoles("ADMIN", "SECURITY_SUPERVISOR"),
  async (req, res, next) => {
    try {
      const data = await getAllVisits();
      res.json({ success: true, data });
    } catch (err) {
      next(err);
    }
  }
);

router.get(
  "/active",
  authenticateJWT,
  authorizeRoles("ADMIN", "SECURITY_SUPERVISOR"),
  async (req, res, next) => {
    try {
      const data = await getActiveVisits();
      res.json({ success: true, data });
    } catch (err) {
      next(err);
    }
  }
);

router.patch(
  "/:id/check-in",
  authenticateJWT,
  authorizeRoles("GATE_OPERATOR"),
  checkInValidator,
  validate,
  async (req, res, next) => {
    try {
      const visit = await checkInVisit(req.params.id, req.user._id);
      res.json({ success: true, data: visit });
    } catch (err) {
      next(err);
    }
  }
);


router.patch(
  "/:id/check-out",
  authenticateJWT,
  authorizeRoles("GATE_OPERATOR"),
  checkOutValidator,
  validate,
  async (req, res, next) => {
    try {
      const visit = await checkOutVisit(req.params.id, req.user._id);
      res.json({ success: true, data: visit });
    } catch (err) {
      next(err);
    }
  }
);

export default router;
