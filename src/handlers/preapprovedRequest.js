import { Router } from "express";
import * as service from "../services/preapprovedRequest.js";
import {
  createPreapprovedValidator,
  updateStatusValidator,
  deleteValidator,
} from "../validators/preapprovedRequest.js";
import { validate } from "../middlewares/validate.js";

const router = Router();

router.post(
  "/",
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

router.get("/", async (req, res, next) => {
  try {
    const data = await service.getAll();
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const data = await service.getById(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Not found" });
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
});

router.patch(
  "/:id/status",
  updateStatusValidator,
  validate,
  async (req, res, next) => {
    try {
      const { status, remarks } = req.body;
      const updated = await service.updateStatus(req.params.id, status, remarks);
      res.json({ success: true, data: updated });
    } catch (err) {
      next(err);
    }
  }
);
router.delete(
  "/:id",
  deleteValidator,
  validate,
  async (req, res, next) => {
    try {
      const deleted = await service.deleteById(req.params.id);
      if (!deleted) return res.status(404).json({ success: false, message: "Not found" });
      res.json({ success: true, message: "Preapproved request deleted successfully" });
    } catch (err) {
      next(err);
    }
  }
);
export default router;
