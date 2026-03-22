import Visitor from "../models/visitors.js";
import NotFoundError from "../errors/not-found-error.js";

export const createVisitor = async (data) => {
  const visitor = await Visitor.create(data);
  return visitor;
};

export const findAllVisitors = async (query) => {
  const {
    page = 1,
    limit = 10,
    sortBy = "createdAt",
    sortOrder = -1,
    search,
    visitorType,
    phone,
  } = query;

  const pageNumber = Math.max(parseInt(page, 10) || 1, 1);
  const limitNumber = Math.min(Math.max(parseInt(limit, 10) || 10, 1), 100);
  const sortOrderNumber = Number(sortOrder) === 1 ? 1 : -1;

  const allowedSortFields = ["createdAt", "updatedAt", "firstName", "lastName"];
  const sortField = allowedSortFields.includes(sortBy) ? sortBy : "createdAt";

  const filters = {};

  if (visitorType) {
    filters.visitorType = visitorType;
  }

  if (phone) {
    filters.phone = phone;
  }

  if (search) {
    const regex = new RegExp(search, "i");
    filters.$or = [
      { firstName: { $regex: regex } },
      { lastName: { $regex: regex } },
      { address: { $regex: regex } },
    ];
  }

  const visitors = await Visitor.find(filters)
    .skip((pageNumber - 1) * limitNumber)
    .limit(limitNumber)
    .sort({ [sortField]: sortOrderNumber });

  return visitors;
};

export const findVisitorById = async (id) => {
  const visitor = await Visitor.findById(id);
  if (!visitor) {
    throw new NotFoundError("Visitor not found");
  }
  return visitor;
};

export const updateVisitor = async (id, data) => {
  const visitor = await Visitor.findByIdAndUpdate(id, data, { new: true });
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

