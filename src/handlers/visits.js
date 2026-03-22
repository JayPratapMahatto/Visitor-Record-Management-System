import { Router } from "express";
import auth from "../middlewares/auth.js";
import authorize from "../middlewares/authorize.js";
import {
  listVisitsValidator,
  createVisitValidator,
  updateVisitValidator,
  visitIdParamValidator,
} from "../validators/visits.js";
import {
  createVisit,
  findAllVisits,
  findVisitById,
  updateVisit,
  checkInVisit,
  checkOutVisit,
  getVisitSummaryStats,
} from "../services/visits.js";

const router = Router();

router.use(auth);

router.get(
  "/",
  authorize("ADMIN", "GATE_OPERATOR"),
  listVisitsValidator,
  async (req, res, next) => {
    try {
      const visits = await findAllVisits(req.query);
      res.status(200).json(visits);
    } catch (error) {
      next(error);
    }
  }
);

router.post(
  "/",
  authorize("ADMIN", "GATE_OPERATOR"),
  createVisitValidator,
  async (req, res, next) => {
    try {
      const payload = {
        ...req.body,
        createdBy: req.user.id,
      };
      const visit = await createVisit(payload);
      res.status(201).json(visit);
    } catch (error) {
      next(error);
    }
  }
);

router.get(
  "/summary",
  authorize("ADMIN"),
  async (req, res, next) => {
    try {
      const summary = await getVisitSummaryStats();
      res.status(200).json(summary);
    } catch (error) {
      next(error);
    }
  }
);

router.get(
  "/:id",
  authorize("ADMIN", "GATE_OPERATOR"),
  visitIdParamValidator,
  async (req, res, next) => {
    try {
      const visit = await findVisitById(req.params.id);
      res.status(200).json(visit);
    } catch (error) {
      next(error);
    }
  }
);

router.patch(
  "/:id",
  authorize("ADMIN", "GATE_OPERATOR"),
  updateVisitValidator,
  async (req, res, next) => {
    try {
      const visit = await updateVisit(req.params.id, req.body);
      res.status(200).json(visit);
    } catch (error) {
      next(error);
    }
  }
);

router.post(
  "/:id/check-in",
  authorize("ADMIN", "GATE_OPERATOR"),
  visitIdParamValidator,
  async (req, res, next) => {
    try {
      const visit = await checkInVisit(req.params.id, req.user.id);
      res.status(200).json(visit);
    } catch (error) {
      next(error);
    }
  }
);

router.post(
  "/:id/check-out",
  authorize("ADMIN", "GATE_OPERATOR"),
  visitIdParamValidator,
  async (req, res, next) => {
    try {
      const visit = await checkOutVisit(req.params.id, req.user.id);
      res.status(200).json(visit);
    } catch (error) {
      next(error);
    }
  }
);

export default router;

