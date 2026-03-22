import Gate from "../models/gates.js";
import NotFoundError from "../errors/not-found-error.js";

export const createGate = async (gateData) => {
  const gate = await Gate.create(gateData);
  return gate;
};

export const findAllGates = async (query) => {
  const {
    page = 1,
    limit = 10,
    sortBy = "createdAt",
    sortOrder = -1,
    search,
    isActive,
  } = query;

  const pageNumber = Math.max(parseInt(page, 10) || 1, 1);
  const limitNumber = Math.min(Math.max(parseInt(limit, 10) || 10, 1), 100);
  const sortOrderNumber = Number(sortOrder) === 1 ? 1 : -1;

  const allowedSortFields = ["createdAt", "updatedAt", "name", "location"];
  const sortField = allowedSortFields.includes(sortBy) ? sortBy : "createdAt";

  const filters = {};

  if (typeof isActive !== "undefined") {
    if (isActive === "true" || isActive === true) filters.isActive = true;
    if (isActive === "false" || isActive === false) filters.isActive = false;
  }

  if (search) {
    filters.$or = [
      { name: { $regex: search, $options: "i" } },
      { location: { $regex: search, $options: "i" } },
      { description: { $regex: search, $options: "i" } },
    ];
  }

  const paginatedResult = await Gate.find(filters)
    .skip((pageNumber - 1) * limitNumber)
    .limit(limitNumber)
    .sort({ [sortField]: sortOrderNumber });

  return paginatedResult;
};

export const findGateById = async (id) => {
  const gate = await Gate.findById(id);
  if (!gate) {
    throw new NotFoundError("Gate not found");
  }
  return gate;
};

export const updateGate = async (id, gateData) => {
  const gate = await Gate.findByIdAndUpdate(id, gateData, { new: true });
  if (!gate) {
    throw new NotFoundError("Gate not found");
  }
  return gate;
};

export const deleteGate = async (id) => {
  const gate = await Gate.findByIdAndDelete(id);
  if (!gate) {
    throw new NotFoundError("Gate not found");
  }
  return gate;
};
