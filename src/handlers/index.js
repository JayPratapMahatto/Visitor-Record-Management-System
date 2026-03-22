import { Router } from "express";
import gatesRouter from "./gates.js";
import authRouter from "./auth.js";
import visitorsRouter from "./visitors.js";
import departmentsRouter from "./departments.js";
import preapprovedRequestsRouter from "./preapprovedRequests.js";
import visitsRouter from "./visits.js";
import visitRoutesRouter from "./visitRoutes.js";
import gatePassesRouter from "./gatePasses.js";
import visitorDocumentsRouter from "./visitorDocuments.js";
import watchlistEntriesRouter from "./watchlistEntries.js";
import notificationLogsRouter from "./notificationLogs.js";
import auditLogsRouter from "./auditLogs.js";

const router = Router();

router.use("/auth", authRouter);
router.use("/gates", gatesRouter);
router.use("/visitors", visitorsRouter);
router.use("/departments", departmentsRouter);
router.use("/preapproved-requests", preapprovedRequestsRouter);
router.use("/visits", visitsRouter);
router.use("/visit-routes", visitRoutesRouter);
router.use("/gate-passes", gatePassesRouter);
router.use("/visitor-documents", visitorDocumentsRouter);
router.use("/watchlist-entries", watchlistEntriesRouter);
router.use("/notification-logs", notificationLogsRouter);
router.use("/audit-logs", auditLogsRouter);

export default router;
