import { Router } from "express";
import auth from "../middlewares/auth.js";
import authorize from "../middlewares/authorize.js";
import {
  listVisitorsValidator,
  createVisitorValidator,
  updateVisitorValidator,
} from "../validators/visitors.js";
import {
  createVisitor,
  findAllVisitors,
  findVisitorById,
  updateVisitor,
  deleteVisitor,
} from "../services/visitors.js";

const router = Router();

router.use(auth);

router.get(
  "/",
  authorize("ADMIN", "GATE_OPERATOR"),
  listVisitorsValidator,
  async (req, res, next) => {
    try {
      const visitors = await findAllVisitors(req.query);
      res.status(200).json(visitors);
    } catch (error) {
      next(error);
    }
  }
);

router.post(
  "/",
  authorize("ADMIN", "GATE_OPERATOR"),
  createVisitorValidator,
  async (req, res, next) => {
    try {
      const visitor = await createVisitor(req.body);
      res.status(201).json(visitor);
    } catch (error) {
      next(error);
    }
  }
);

router.get(
  "/:id",
  authorize("ADMIN", "GATE_OPERATOR"),
  async (req, res, next) => {
    try {
      const visitor = await findVisitorById(req.params.id);
      res.status(200).json(visitor);
    } catch (error) {
      next(error);
    }
  }
);

router.patch(
  "/:id",
  authorize("ADMIN", "GATE_OPERATOR"),
  updateVisitorValidator,
  async (req, res, next) => {
    try {
      const visitor = await updateVisitor(req.params.id, req.body);
      res.status(200).json(visitor);
    } catch (error) {
      next(error);
    }
  }
);

router.delete(
  "/:id",
  authorize("ADMIN"),
  async (req, res, next) => {
    try {
      await deleteVisitor(req.params.id);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
);

export default router;

