import crypto from "crypto";
import Visit, { VISIT_STATUSES } from "../models/visits.js";
import NotFoundError from "../errors/not-found-error.js";

const generateRandomToken = () => {
  return crypto.randomBytes(8).toString("hex").toUpperCase();
};

const generateUniqueTokenNumber = async () => {
  // Simple retry loop to avoid token collisions
  for (let i = 0; i < 5; i += 1) {
    const token = generateRandomToken();
    // eslint-disable-next-line no-await-in-loop
    const exists = await Visit.exists({ tokenNumber: token });
    if (!exists) {
      return token;
    }
  }

  throw new Error("Failed to generate unique token number");
};

export const createVisit = async (data) => {
  const tokenNumber = await generateUniqueTokenNumber();
  const visit = await Visit.create({
    ...data,
    tokenNumber,
    qrCodeValue: data.qrCodeValue || tokenNumber,
  });
  return visit;
};

export const findAllVisits = async (query) => {
  const {
    page = 1,
    limit = 10,
    sortBy = "createdAt",
    sortOrder = -1,
    status,
    department,
    gate,
    visitor,
    dateFrom,
    dateTo,
  } = query;

  const pageNumber = Math.max(parseInt(page, 10) || 1, 1);
  const limitNumber = Math.min(Math.max(parseInt(limit, 10) || 10, 1), 100);
  const sortOrderNumber = Number(sortOrder) === 1 ? 1 : -1;

  const allowedSortFields = [
    "createdAt",
    "updatedAt",
    "checkInTime",
    "checkOutTime",
    "status",
  ];
  const sortField = allowedSortFields.includes(sortBy) ? sortBy : "createdAt";

  const filters = {};

  if (status && VISIT_STATUSES.includes(status)) {
    filters.status = status;
  }

  if (department) {
    filters.department = department;
  }

  if (gate) {
    filters.gate = gate;
  }

  if (visitor) {
    filters.visitor = visitor;
  }

  if (dateFrom || dateTo) {
    filters.checkInTime = {};
    if (dateFrom) {
      filters.checkInTime.$gte = new Date(dateFrom);
    }
    if (dateTo) {
      filters.checkInTime.$lte = new Date(dateTo);
    }
  }

  const visits = await Visit.find(filters)
    .populate("visitor department officer gate preapprovedRequest createdBy")
    .skip((pageNumber - 1) * limitNumber)
    .limit(limitNumber)
    .sort({ [sortField]: sortOrderNumber });

  return visits;
};

export const findVisitById = async (id) => {
  const visit = await Visit.findById(id).populate(
    "visitor department officer gate preapprovedRequest createdBy updatedBy"
  );
  if (!visit) {
    throw new NotFoundError("Visit not found");
  }
  return visit;
};

export const updateVisit = async (id, data) => {
  const visit = await Visit.findByIdAndUpdate(id, data, {
    new: true,
  });
  if (!visit) {
    throw new NotFoundError("Visit not found");
  }
  return visit;
};

export const checkInVisit = async (id, userId) => {
  const visit = await Visit.findById(id);
  if (!visit) {
    throw new NotFoundError("Visit not found");
  }

  visit.checkInTime = new Date();
  visit.status = "IN_PROGRESS";
  visit.completedFlag = false;
  visit.updatedBy = userId;

  await visit.save();
  return visit;
};

export const checkOutVisit = async (id, userId) => {
  const visit = await Visit.findById(id);
  if (!visit) {
    throw new NotFoundError("Visit not found");
  }

  visit.checkOutTime = new Date();
  visit.status = "COMPLETED";
  visit.completedFlag = true;
  visit.updatedBy = userId;

  await visit.save();
  return visit;
};

export const getVisitSummaryStats = async () => {
  const pipeline = [
    {
      $group: {
        _id: "$status",
        count: { $sum: 1 },
      },
    },
  ];

  const results = await Visit.aggregate(pipeline);

  return results.map((item) => ({
    status: item._id,
    count: item.count,
  }));
};

