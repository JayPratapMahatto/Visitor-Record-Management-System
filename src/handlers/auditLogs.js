import { Router } from "express";
import auth from "../middlewares/auth.js";
import authorize from "../middlewares/authorize.js";
import { listAuditLogsValidator } from "../validators/auditLogs.js";
import { listAuditLogs } from "../services/auditLogs.js";

const router = Router();

router.use(auth);

router.get(
  "/",
  authorize("ADMIN"),
  listAuditLogsValidator,
  async (req, res, next) => {
    try {
      const logs = await listAuditLogs(req.query);
      res.status(200).json(logs);
    } catch (error) {
      next(error);
    }
  }
);

export default router;

