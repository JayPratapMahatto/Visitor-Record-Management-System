import { Router } from "express";
import auth from "../middlewares/auth.js";
import authorize from "../middlewares/authorize.js";
import {
  listDepartmentsValidator,
  createDepartmentValidator,
  updateDepartmentValidator,
} from "../validators/departments.js";
import {
  createDepartment,
  findAllDepartments,
  findDepartmentById,
  updateDepartment,
  deleteDepartment,
} from "../services/departments.js";

const router = Router();

router.use(auth);

router.get(
  "/",
  authorize("ADMIN"),
  listDepartmentsValidator,
  async (req, res, next) => {
    try {
      const departments = await findAllDepartments(req.query);
      res.status(200).json(departments);
    } catch (error) {
      next(error);
    }
  }
);

router.post(
  "/",
  authorize("ADMIN"),
  createDepartmentValidator,
  async (req, res, next) => {
    try {
      const department = await createDepartment(req.body);
      res.status(201).json(department);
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
      const department = await findDepartmentById(req.params.id);
      res.status(200).json(department);
    } catch (error) {
      next(error);
    }
  }
);

router.patch(
  "/:id",
  authorize("ADMIN"),
  updateDepartmentValidator,
  async (req, res, next) => {
    try {
      const department = await updateDepartment(req.params.id, req.body);
      res.status(200).json(department);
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
      await deleteDepartment(req.params.id);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
);

export default router;

