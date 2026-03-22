import PreapprovedRequest, {
  APPROVAL_STATUSES,
} from "../models/preapprovedRequest.js";
import NotFoundError from "../errors/not-found-error.js";

export const createPreapprovedRequest = async (data) => {
  const request = await PreapprovedRequest.create(data);
  return request;
};

export const findAllPreapprovedRequests = async (query) => {
  const {
    page = 1,
    limit = 10,
    sortBy = "createdAt",
    sortOrder = -1,
    status,
    department,
    visitor,
    officer,
    dateFrom,
    dateTo,
  } = query;

  const pageNumber = Math.max(parseInt(page, 10) || 1, 1);
  const limitNumber = Math.min(Math.max(parseInt(limit, 10) || 10, 1), 100);
  const sortOrderNumber = Number(sortOrder) === 1 ? 1 : -1;

  const allowedSortFields = ["createdAt", "updatedAt", "requestedDate", "status"];
  const sortField = allowedSortFields.includes(sortBy) ? sortBy : "createdAt";

  const filters = {};

  if (status && APPROVAL_STATUSES.includes(status)) {
    filters.status = status;
  }

  if (department) {
    filters.department = department;
  }

  if (visitor) {
    filters.visitor = visitor;
  }

  if (officer) {
    filters.officer = officer;
  }

  if (dateFrom || dateTo) {
    filters.requestedDate = {};
    if (dateFrom) {
      filters.requestedDate.$gte = new Date(dateFrom);
    }
    if (dateTo) {
      filters.requestedDate.$lte = new Date(dateTo);
    }
  }

  const requests = await PreapprovedRequest.find(filters)
    .populate("visitor department officer createdBy approvedBy")
    .skip((pageNumber - 1) * limitNumber)
    .limit(limitNumber)
    .sort({ [sortField]: sortOrderNumber });

  return requests;
};

export const findPreapprovedRequestById = async (id) => {
  const request = await PreapprovedRequest.findById(id).populate(
    "visitor department officer createdBy approvedBy"
  );
  if (!request) {
    throw new NotFoundError("Pre-approved request not found");
  }
  return request;
};

export const updatePreapprovedRequest = async (id, data) => {
  const request = await PreapprovedRequest.findByIdAndUpdate(id, data, {
    new: true,
  });
  if (!request) {
    throw new NotFoundError("Pre-approved request not found");
  }
  return request;
};

export const updatePreapprovedRequestStatus = async (
  id,
  { status, remarks, rejectedReason, approvedBy }
) => {
  const request = await PreapprovedRequest.findById(id);

  if (!request) {
    throw new NotFoundError("Pre-approved request not found");
  }

  if (!APPROVAL_STATUSES.includes(status)) {
    throw new Error("Invalid approval status");
  }

  request.status = status;

  if (remarks !== undefined) {
    request.remarks = remarks;
  }

  if (status === "APPROVED") {
    request.approvedAt = new Date();
    if (approvedBy) {
      request.approvedBy = approvedBy;
    }
    request.rejectedReason = undefined;
  }

  if (status === "REJECTED") {
    request.rejectedReason = rejectedReason || request.rejectedReason;
  }

  await request.save();

  return request;
};

