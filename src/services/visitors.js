import NotFoundError from "../errors/not-found-error.js";
import Visitor from "../models/visitors.js";

export const createVisitor = async (visitorData) => {
  const visitor = await Visitor.create(visitorData);
  return visitor;
};

export const findAllVisitor = async (query) => {
  const { page = 1, limit = 10, sortBy = "createdAt", sortOrder = -1 } = query;

  if (query.search) {
    query.$or = [
      { first_name: { $regex: query.search, $options: "i" } },
      { last_name: { $regex: query.search, $options: "i" } },
      { address: { $regex: query.search, $options: "i" } },
      { visitor_type: { $regex: query.search, $options: "i" } },
      { phone: { $regex: query.search, $options: "i" } },
    ];
  }

  const paginatedResult = await Visitor.find(filters)
    .skip((page - 1) * limit)
    .limit(limit)
    .sort({ [sortBy]: sortOrder });

  return paginatedResult;
};

export const findVisitorById = async (id) => {
  const visitor = await Visitor.findById(id);
  if (!visitor) {
    throw new NotFoundError("Visitor not found");
  }
  return visitor;
};

export const updateVisitor = async (id, gateData) => {
  const visitor = await Visitor.findByIdAndUpdate(id, gateData, { new: true });

  if (!visitor) {
    throw new NotFoundError("Visitor not found");
  }
  return visitor;
};

export const deleteVisitor = async (id) => {
  const visitor = await Visitor.findByIdAndDelete(id);
  if (!visitor) {
    throw new NotFoundError("Visitor not found");
  }
  return visitor;
};
