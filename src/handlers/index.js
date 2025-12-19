import { Router } from "express";
import gatesRouter from "./gates.js";
import visitorsRouter from "./visitors.js";
import departmentRouter from "./department.js";
import preapprovedRequestRouter from "./preapprovedRequest.js";

const router = Router();

router.use("/gates", gatesRouter);
router.use("/visitors", visitorsRouter);
router.use("/departments", departmentRouter);
router.use("/preapproved-requests", preapprovedRequestRouter);

export default router;
