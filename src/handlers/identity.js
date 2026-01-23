import { Router } from "express";
import * as service from "../services/identity.service.js";
import {
  createDocumentValidator,
  updateDocumentValidator,
  createWatchlistValidator,
  updateWatchlistValidator,
} from "../validators/identity.js";
import { validate } from "../middlewares/validate.js";
import { authenticateJWT } from "../middlewares/auth.js";
import { authorizeRoles } from "../middlewares/authorize.js";

const router = Router();

router.post(
  "/documents",
  authenticateJWT,
  authorizeRoles("ADMIN", "DEPARTMENT_OFFICER"),
  createDocumentValidator,
  validate,
  async (req, res, next) => {
    try {
      const data = await service.createDocument({
        ...req.body,
        verified_by: req.user._id,
      });
      res.status(201).json({ success: true, data });
    } catch (err) {
      next(err);
    }
  }
);


router.get(
  "/documents",
  authenticateJWT,
  authorizeRoles("ADMIN", "DEPARTMENT_OFFICER", "SECURITY_SUPERVISOR"),
  async (req, res, next) => {
    try {
      const data = await service.getAllDocuments();
      res.json({ success: true, data });
    } catch (err) {
      next(err);
    }
  }
);

router.get("/documents/:id", authenticateJWT, async (req, res, next) => {
  try {
    const data = await service.getDocumentById(req.params.id);
    if (!data)
      return res.status(404).json({ success: false, message: "Not found" });
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
});


router.patch(
  "/documents/:id",
  authenticateJWT,
  authorizeRoles("ADMIN", "DEPARTMENT_OFFICER"),
  updateDocumentValidator,
  validate,
  async (req, res, next) => {
    try {
      const updated = await service.updateDocument(req.params.id, req.body);
      if (!updated)
        return res.status(404).json({ success: false, message: "Not found" });
      res.json({ success: true, data: updated });
    } catch (err) {
      next(err);
    }
  }
);

router.delete(
  "/documents/:id",
  authenticateJWT,
  authorizeRoles("ADMIN"),
  async (req, res, next) => {
    try {
      const deleted = await service.deleteDocument(req.params.id);
      if (!deleted)
        return res.status(404).json({ success: false, message: "Not found" });
      res.json({
        success: true,
        message: "Visitor document deleted successfully",
      });
    } catch (err) {
      next(err);
    }
  }
);


router.post(
  "/watchlist",
  authenticateJWT,
  authorizeRoles("ADMIN", "SECURITY_SUPERVISOR"),
  createWatchlistValidator,
  validate,
  async (req, res, next) => {
    try {
      const data = await service.createWatchlist({
        ...req.body,
        created_by: req.user._id,
      });
      res.status(201).json({ success: true, data });
    } catch (err) {
      next(err);
    }
  }
);

router.get(
  "/watchlist",
  authenticateJWT,
  authorizeRoles("ADMIN", "SECURITY_SUPERVISOR"),
  async (req, res, next) => {
    try {
      const data = await service.getAllWatchlist();
      res.json({ success: true, data });
    } catch (err) {
      next(err);
    }
  }
);

router.get("/watchlist/:id", authenticateJWT, async (req, res, next) => {
  try {
    const data = await service.getWatchlistById(req.params.id);
    if (!data)
      return res.status(404).json({ success: false, message: "Not found" });
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
});

router.patch(
  "/watchlist/:id",
  authenticateJWT,
  authorizeRoles("ADMIN", "SECURITY_SUPERVISOR"),
  updateWatchlistValidator,
  validate,
  async (req, res, next) => {
    try {
      const updated = await service.updateWatchlist(req.params.id, req.body);
      if (!updated)
        return res.status(404).json({ success: false, message: "Not found" });
      res.json({ success: true, data: updated });
    } catch (err) {
      next(err);
    }
  }
);

router.delete(
  "/watchlist/:id",
  authenticateJWT,
  authorizeRoles("ADMIN"),
  async (req, res, next) => {
    try {
      const deleted = await service.deleteWatchlist(req.params.id);
      if (!deleted)
        return res.status(404).json({ success: false, message: "Not found" });
      res.json({
        success: true,
        message: "Watchlist entry deleted successfully",
      });
    } catch (err) {
      next(err);
    }
  }
);

export default router;
