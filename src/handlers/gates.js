import { Router } from "express";
import {
  createGateValidator,
  updateGateValidator,
} from "../validators/gates.js";
import {
  createGate,
  findAllGates,
  findGateById,
  updateGate,
  deleteGate,
} from "../services/gates.js";
import auth from "../middlewares/auth.js";
import authorize from "../middlewares/authorize.js";

const router = Router();

router.use(auth);

router.post(
  "/",
  authorize("ADMIN"),
  createGateValidator,
  async (req, res, next) => {
  try {
    const gate = await createGate(req.body);
    res.status(201).json(gate);
  } catch (error) {
    next(error);
  }
  }
);

router.get("/", authorize("ADMIN", "GATE_OPERATOR"), async (req, res, next) => {
  try {
    const gates = await findAllGates(req.query);
    res.status(200).json(gates);
  } catch (error) {
    next(error);
  }
});

router.get("/:id", authorize("ADMIN", "GATE_OPERATOR"), async (req, res, next) => {
  try {
    const gate = await findGateById(req.params.id);
    res.status(200).json(gate);
  } catch (error) {
    next(error);
  }
});

router.patch(
  "/:id",
  authorize("ADMIN"),
  updateGateValidator,
  async (req, res, next) => {
  try {
    const gate = await updateGate(req.params.id, req.body);
    res.status(200).json(gate);
  } catch (error) {
    next(error);
  }
  }
);

router.delete("/:id", authorize("ADMIN"), async (req, res, next) => {
  try {
    await deleteGate(req.params.id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

export default router;
