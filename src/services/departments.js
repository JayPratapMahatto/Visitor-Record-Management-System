import Department from "../models/departments.js";
import NotFoundError from "../errors/not-found-error.js";

export const createDepartment = async (data) => {
  const department = await Department.create(data);
  return department;
};

export const findAllDepartments = async (query) => {
  const {
    page = 1,
    limit = 10,
    sortBy = "createdAt",
    sortOrder = -1,
    search,
  } = query;

  const pageNumber = Math.max(parseInt(page, 10) || 1, 1);
  const limitNumber = Math.min(Math.max(parseInt(limit, 10) || 10, 1), 100);
  const sortOrderNumber = Number(sortOrder) === 1 ? 1 : -1;

  const allowedSortFields = ["createdAt", "updatedAt", "nameEn", "code"];
  const sortField = allowedSortFields.includes(sortBy) ? sortBy : "createdAt";

  const filters = {};

  if (search) {
    const regex = new RegExp(search, "i");
    filters.$or = [
      { nameEn: { $regex: regex } },
      { nameNp: { $regex: regex } },
      { code: { $regex: regex } },
    ];
  }

  const departments = await Department.find(filters)
    .skip((pageNumber - 1) * limitNumber)
    .limit(limitNumber)
    .sort({ [sortField]: sortOrderNumber });

  return departments;
};

export const findDepartmentById = async (id) => {
  const department = await Department.findById(id);
  if (!department) {
    throw new NotFoundError("Department not found");
  }
  return department;
};

export const updateDepartment = async (id, data) => {
  const department = await Department.findByIdAndUpdate(id, data, {
    new: true,
  });
  if (!department) {
    throw new NotFoundError("Department not found");
  }
  return department;
};

export const deleteDepartment = async (id) => {
  const department = await Department.findByIdAndDelete(id);
  if (!department) {
    throw new NotFoundError("Department not found");
  }
  return department;
};

