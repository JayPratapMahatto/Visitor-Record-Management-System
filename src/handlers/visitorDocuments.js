import { Router } from "express";
import auth from "../middlewares/auth.js";
import authorize from "../middlewares/authorize.js";
import {
  listVisitorDocumentsValidator,
  createVisitorDocumentValidator,
  updateVisitorDocumentValidator,
} from "../validators/visitorDocuments.js";
import {
  createVisitorDocument,
  findAllVisitorDocuments,
  findVisitorDocumentById,
  updateVisitorDocument,
  deleteVisitorDocument,
} from "../services/visitorDocuments.js";

const router = Router();

router.use(auth);

router.get(
  "/",
  authorize("ADMIN"),
  listVisitorDocumentsValidator,
  async (req, res, next) => {
    try {
      const docs = await findAllVisitorDocuments(req.query);
      res.status(200).json(docs);
    } catch (error) {
      next(error);
    }
  }
);

router.post(
  "/",
  authorize("ADMIN"),
  createVisitorDocumentValidator,
  async (req, res, next) => {
    try {
      const doc = await createVisitorDocument(req.body);
      res.status(201).json(doc);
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
      const doc = await findVisitorDocumentById(req.params.id);
      res.status(200).json(doc);
    } catch (error) {
      next(error);
    }
  }
);

router.patch(
  "/:id",
  authorize("ADMIN"),
  updateVisitorDocumentValidator,
  async (req, res, next) => {
    try {
      const doc = await updateVisitorDocument(req.params.id, req.body);
      res.status(200).json(doc);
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
      await deleteVisitorDocument(req.params.id);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
);

export default router;

