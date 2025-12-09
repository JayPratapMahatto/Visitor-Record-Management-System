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

const router = Router();

router.post("/", createGateValidator, async (req, res, next) => {
  try {
    const gate = await createGate(req.body);
    res.status(201).json(gate);
  } catch (error) {
    next(error);
  }
});

router.get("/", async (req, res, next) => {
  try {
    const gates = await findAllGates(req.query);
    res.status(200).json(gates);
  } catch (error) {
    next(error);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const gate = await findGateById(req.params.id);
    res.status(200).json(gate);
  } catch (error) {
    next(error);
  }
});

router.patch("/:id", updateGateValidator, async (req, res, next) => {
  try {
    const gate = await updateGate(req.params.id, req.body);
    res.status(200).json(gate);
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    await deleteGate(req.params.id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

export default router;
