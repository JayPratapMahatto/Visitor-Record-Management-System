import { Router } from "express";
import gatesRouter from "./gates.js";
import visitorsRouter from "./visitors.js"

const router = Router();

router.use("/gates", gatesRouter);
router.use("/visitors", visitorsRouter)

export default router;
