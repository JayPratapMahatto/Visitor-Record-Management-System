import { Router } from "express";
import {
  createDepartmentValidator,updateDepartmentValidator,
} from "../validators/department.js";
import {
  createDepartment,
  findAllDepartments,
  findDepartmentById,
  updateDepartment,
  deleteDepartment,
} from "../services/department.js";

const router = Router();

router.post("/", createDepartmentValidator, async (req, res, next) => {
  try {
    const dept = await createDepartment(req.body);
    res.status(201).json(dept);
  } catch (error) {
    next(error);
  }
});

router.get("/", async (req, res, next) => {
  try {
    const depts = await findAllDepartments(req.query);
    res.status(200).json(depts);
  } catch (error) {
    next(error);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const dept = await findDepartmentById(req.params.id);
    res.status(200).json(dept);
  } catch (error) {
    next(error);
  }
});

 router.patch("/:id", updateDepartmentValidator, async (req, res, next) => {
  try {
    const dept = await updateDepartment(req.params.id, req.body);
    res.status(200).json(dept);
  } catch (error) {
    next(error);
  }
});




router.delete("/:id", async (req, res, next) => {
  try {
    await deleteDepartment(req.params.id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

export default router;
