import { Router } from "express";
import auth from "../middlewares/auth.js";
import authorize from "../middlewares/authorize.js";
import {
  listWatchlistEntriesValidator,
  createWatchlistEntryValidator,
  updateWatchlistEntryValidator,
} from "../validators/watchlistEntries.js";
import {
  createWatchlistEntry,
  findAllWatchlistEntries,
  findWatchlistEntryById,
  updateWatchlistEntry,
  deleteWatchlistEntry,
} from "../services/watchlistEntries.js";

const router = Router();

router.use(auth);

router.get(
  "/",
  authorize("ADMIN"),
  listWatchlistEntriesValidator,
  async (req, res, next) => {
    try {
      const entries = await findAllWatchlistEntries(req.query);
      res.status(200).json(entries);
    } catch (error) {
      next(error);
    }
  }
);

router.post(
  "/",
  authorize("ADMIN"),
  createWatchlistEntryValidator,
  async (req, res, next) => {
    try {
      const payload = {
        ...req.body,
        createdBy: req.user.id,
      };
      const entry = await createWatchlistEntry(payload);
      res.status(201).json(entry);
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
      const entry = await findWatchlistEntryById(req.params.id);
      res.status(200).json(entry);
    } catch (error) {
      next(error);
    }
  }
);

router.patch(
  "/:id",
  authorize("ADMIN"),
  updateWatchlistEntryValidator,
  async (req, res, next) => {
    try {
      const entry = await updateWatchlistEntry(req.params.id, req.body);
      res.status(200).json(entry);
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
      await deleteWatchlistEntry(req.params.id);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
);

export default router;

