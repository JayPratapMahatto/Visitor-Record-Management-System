import { Router } from "express";
import gatesRouter from "./gates.js";
import departmentRouter from "./department.js";
import preapprovedRequestRouter from "./preapprovedRequest.js";
import usersRouter from "./users.js";
import rolesRouter from "./roles.js";
import userRolesRouter from "./userRoles.js";
import visitorsRouter from "./visitors.js";
import identityRoutes from "./identity.js";
import visitsRouter from "./visits.js"; 

const router = Router();

router.use("/users", usersRouter);
router.use("/roles", rolesRouter);
router.use("/user-roles", userRolesRouter);
router.use("/gates", gatesRouter);
router.use("/visitors", visitorsRouter);
router.use("/departments", departmentRouter);
router.use("/preapproved-requests", preapprovedRequestRouter);
router.use("/visitors", visitorsRouter);
router.use("/identity", identityRoutes);
router.use("/visits", visitsRouter);

export default router;
