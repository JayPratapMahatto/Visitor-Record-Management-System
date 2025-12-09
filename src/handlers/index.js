import { Router } from "express";
import gatesRouter from "./gates.js";

const router = Router();

router.use("/gates", gatesRouter);

export default router;
