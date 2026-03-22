import { Router } from "express";
import auth from "../middlewares/auth.js";
import authorize from "../middlewares/authorize.js";
import {
  listGatePassesValidator,
  createGatePassValidator,
  updateGatePassValidator,
} from "../validators/gatePasses.js";
import {
  createGatePass,
  findAllGatePasses,
  findGatePassById,
  updateGatePass,
  deleteGatePass,
} from "../services/gatePasses.js";

const router = Router();

router.use(auth);

router.get(
  "/",
  authorize("ADMIN", "GATE_OPERATOR"),
  listGatePassesValidator,
  async (req, res, next) => {
    try {
      const passes = await findAllGatePasses(req.query);
      res.status(200).json(passes);
    } catch (error) {
      next(error);
    }
  }
);

router.post(
  "/",
  authorize("ADMIN", "GATE_OPERATOR"),
  createGatePassValidator,
  async (req, res, next) => {
    try {
      const pass = await createGatePass(req.body);
      res.status(201).json(pass);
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
      const pass = await findGatePassById(req.params.id);
      res.status(200).json(pass);
    } catch (error) {
      next(error);
    }
  }
);

router.patch(
  "/:id",
  authorize("ADMIN", "GATE_OPERATOR"),
  updateGatePassValidator,
  async (req, res, next) => {
    try {
      const pass = await updateGatePass(req.params.id, req.body);
      res.status(200).json(pass);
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
      await deleteGatePass(req.params.id);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
);

export default router;

