import { Router } from "express";
import * as service from "../services/identity.service.js";
import {
  createDocumentValidator,
  updateDocumentValidator,
  createWatchlistValidator,
  updateWatchlistValidator,
} from "../validators/identity.js";
import { authenticateJWT } from "../middlewares/auth.js";
import { authorizeRoles } from "../middlewares/authorize.js";

const router = Router();

//////////////////////////////////////////////////
// VISITOR DOCUMENTS
//////////////////////////////////////////////////

// Create Visitor Document
router.post(
  "/documents",
  authenticateJWT,
  authorizeRoles("ADMIN", "DEPARTMENT_OFFICER"),
  createDocumentValidator,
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

// Get All Visitor Documents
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

// Get Visitor Document by ID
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

// Update Visitor Document
router.patch(
  "/documents/:id",
  authenticateJWT,
  authorizeRoles("ADMIN", "DEPARTMENT_OFFICER"),
  updateDocumentValidator,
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

// Delete Visitor Document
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

//////////////////////////////////////////////////
// WATCHLIST
//////////////////////////////////////////////////

// Create Watchlist Entry
router.post(
  "/watchlist",
  authenticateJWT,
  authorizeRoles("ADMIN", "SECURITY_SUPERVISOR"),
  createWatchlistValidator,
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

// Get All Watchlist Entries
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

// Get Watchlist Entry by ID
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

// Update Watchlist Entry
router.patch(
  "/watchlist/:id",
  authenticateJWT,
  authorizeRoles("ADMIN", "SECURITY_SUPERVISOR"),
  updateWatchlistValidator,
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

// Delete Watchlist Entry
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
