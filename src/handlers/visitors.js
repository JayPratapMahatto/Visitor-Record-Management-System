import { Router } from "express";
import {
  createVisitorValidator,
  updateVisitorValidator,
} from "../validators/visitors.js";

import { validationResult } from "express-validator";

import {
  createVisitor,
  deleteVisitor,
  findAllVisitor,
  findVisitorById,
  updateVisitor,
} from "../services/visitors.js";

const router = Router();

router.post("/", createVisitorValidator, async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const visitor = await createVisitor(req.body);
    res.status(201).json(visitor);
  } catch (error) {
    next(error);
  }
});

router.get("/", async (req, res, next) => {
  try {
    const visitor = await findAllVisitor(req.query);
    res.status(200).json(visitor);
  } catch (error) {
    next(error);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const visitor = await findVisitorById(req.params.id);
    res.status(200).json(visitor);
  } catch (error) {
    next(error);
  }
});

router.patch("/:id", updateVisitorValidator, async (req, res, next) => {
  try {
    const visitor = await updateVisitor(req.params.id, req.body);
    res.status(200).json(visitor);
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    await deleteVisitor(req.params.id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});
export default router;
