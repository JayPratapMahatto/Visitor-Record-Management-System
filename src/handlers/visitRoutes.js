import { Router } from "express";
import auth from "../middlewares/auth.js";
import authorize from "../middlewares/authorize.js";
import {
  listVisitRoutesValidator,
  createVisitRouteValidator,
  updateVisitRouteValidator,
} from "../validators/visitRoutes.js";
import {
  createVisitRoute,
  findAllVisitRoutes,
  findVisitRouteById,
  updateVisitRoute,
  deleteVisitRoute,
} from "../services/visitRoutes.js";

const router = Router();

router.use(auth);

router.get(
  "/",
  authorize("ADMIN"),
  listVisitRoutesValidator,
  async (req, res, next) => {
    try {
      const routes = await findAllVisitRoutes(req.query);
      res.status(200).json(routes);
    } catch (error) {
      next(error);
    }
  }
);

router.post(
  "/",
  authorize("ADMIN"),
  createVisitRouteValidator,
  async (req, res, next) => {
    try {
      const route = await createVisitRoute(req.body);
      res.status(201).json(route);
    } catch (error) {
      next(error);
    }
  }
);

router.get(
  "/:id",
  authorize("ADMIN"),
  async (req, res, next) => {
    try {
      const route = await findVisitRouteById(req.params.id);
      res.status(200).json(route);
    } catch (error) {
      next(error);
    }
  }
);

router.patch(
  "/:id",
  authorize("ADMIN"),
  updateVisitRouteValidator,
  async (req, res, next) => {
    try {
      const route = await updateVisitRoute(req.params.id, req.body);
      res.status(200).json(route);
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
      await deleteVisitRoute(req.params.id);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
);

export default router;

