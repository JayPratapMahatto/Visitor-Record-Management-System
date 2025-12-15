import NotFoundError from "../errors/not-found-error.js";
import Visitor from "../models/visitors.js"

export const createVisitor = async (visitorData) => {
  const visitor = await Visitor.create(visitorData);
  return visitor;
};

export const findAllVisitor = async (query) => {
  const {
    page = 1,
    limit = 10,
    sortBy = "createdAt",
    sortOrder = -1,
    search,
    ...filters
  } = query;

  // Search logic
  if (search) {
    filters.$or = [
      { first_name: { $regex: search, $options: "i" } },
      { last_name: { $regex: search, $options: "i" } },
      { address: { $regex: search, $options: "i" } },
      { visitor_type: { $regex: search, $options: "i" } },
      { phone: { $regex: search, $options: "i" } },
    ];
  }

  const visitors = await Visitor.find(filters)
    .skip((page - 1) * limit)
    .limit(Number(limit))
    .sort({ [sortBy]: sortOrder });

  return visitors;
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
