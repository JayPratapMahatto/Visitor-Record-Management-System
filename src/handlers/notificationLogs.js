import { Router } from "express";
import auth from "../middlewares/auth.js";
import authorize from "../middlewares/authorize.js";
import { listNotificationLogsValidator } from "../validators/notificationLogs.js";
import { listNotificationLogs } from "../services/notificationLogs.js";

const router = Router();

router.use(auth);

router.get(
  "/",
  authorize("ADMIN"),
  listNotificationLogsValidator,
  async (req, res, next) => {
    try {
      const logs = await listNotificationLogs(req.query);
      res.status(200).json(logs);
    } catch (error) {
      next(error);
    }
  }
);

export default router;

