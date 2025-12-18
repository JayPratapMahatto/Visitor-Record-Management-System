import Department from "../models/department.js";
import NotFoundError from "../errors/not-found-error.js";

export const createDepartment = async (data) => {
  const dept = await Department.create(data);
  return dept;
};

export const findAllDepartments = async (query) => {
  const { page = 1, limit = 10, sortBy = "createdAt", sortOrder = -1 } = query;

  const searchQuery = {};
  if (query.search) {
    searchQuery.$or = [
      { name_en: { $regex: query.search, $options: "i" } },
      { name_np: { $regex: query.search, $options: "i" } },
      { code: { $regex: query.search, $options: "i" } },
      { description: { $regex: query.search, $options: "i" } },
    ];
  }

  const departments = await Department.find(searchQuery)
    .skip((page - 1) * limit)
    .limit(Number(limit))
    .sort({ [sortBy]: Number(sortOrder) });

  return departments;
};

export const findDepartmentById = async (id) => {
  const dept = await Department.findById(id);
  if (!dept) throw new NotFoundError("Department not found");
  return dept;
};

export const updateDepartment = async (id, data) => {
  const dept = await Department.findByIdAndUpdate(
    id,
    data,
    {
      new: true,
      runValidators: true,
      overwrite: true, 
    }
  );

  if (!dept) throw new NotFoundError("Department not found");
  return dept;
};

export const deleteDepartment = async (id) => {
  const dept = await Department.findByIdAndDelete(id);
  if (!dept) throw new NotFoundError("Department not found");
  return dept;
};
