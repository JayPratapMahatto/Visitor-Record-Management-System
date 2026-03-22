import { Router } from "express";
import auth from "../middlewares/auth.js";
import authorize from "../middlewares/authorize.js";
import {
  listPreapprovedRequestsValidator,
  createPreapprovedRequestValidator,
  updatePreapprovedRequestValidator,
  updatePreapprovedStatusValidator,
} from "../validators/preapprovedRequests.js";
import {
  createPreapprovedRequest,
  findAllPreapprovedRequests,
  findPreapprovedRequestById,
  updatePreapprovedRequest,
  updatePreapprovedRequestStatus,
} from "../services/preapprovedRequests.js";

const router = Router();

router.use(auth);

router.get(
  "/",
  authorize("ADMIN"),
  listPreapprovedRequestsValidator,
  async (req, res, next) => {
    try {
      const requests = await findAllPreapprovedRequests(req.query);
      res.status(200).json(requests);
    } catch (error) {
      next(error);
    }
  }
);

router.post(
  "/",
  authorize("ADMIN"),
  createPreapprovedRequestValidator,
  async (req, res, next) => {
    try {
      const payload = {
        ...req.body,
        createdBy: req.user.id,
      };
      const request = await createPreapprovedRequest(payload);
      res.status(201).json(request);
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
      const request = await findPreapprovedRequestById(req.params.id);
      res.status(200).json(request);
    } catch (error) {
      next(error);
    }
  }
);

router.patch(
  "/:id",
  authorize("ADMIN"),
  updatePreapprovedRequestValidator,
  async (req, res, next) => {
    try {
      const request = await updatePreapprovedRequest(req.params.id, req.body);
      res.status(200).json(request);
    } catch (error) {
      next(error);
    }
  }
);

router.post(
  "/:id/status",
  authorize("ADMIN"),
  updatePreapprovedStatusValidator,
  async (req, res, next) => {
    try {
      const payload = {
        ...req.body,
        approvedBy: req.user.id,
      };
      const request = await updatePreapprovedRequestStatus(
        req.params.id,
        payload
      );
      res.status(200).json(request);
    } catch (error) {
      next(error);
    }
  }
);

export default router;

