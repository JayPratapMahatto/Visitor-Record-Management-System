import Gate from "../models/gates.js";
import NotFoundError from "../errors/not-found-error.js";

export const createGate = async (gateData) => {
  const gate = await Gate.create(gateData);
  return gate;
};

export const findAllGates = async (query) => {
  const { page = 1, limit = 10, sortBy = "createdAt", sortOrder = -1 } = query;
  if (query.search) {
    query.$or = [
      { name: { $regex: query.search, $options: "i" } },
      { location: { $regex: query.search, $options: "i" } },
      { description: { $regex: query.search, $options: "i" } },
    ];
  }
  const paginatedResult = await Gate.find(query)
    .skip((page - 1) * limit)
    .limit(limit)
    .sort({ [sortBy]: sortOrder });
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
