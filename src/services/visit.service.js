import Visit from "../models/visit.js";
import { logAudit } from "./audit.service.js";

export const createVisit = async (data, userId) => {
  const existing = await Visit.findOne({
    visitor: data.visitor,
    status: { $in: ["PENDING", "IN_PROGRESS"] },
  });

  if (existing) {
    throw new Error("Visitor already has an active visit");
  }

  const visit = await Visit.create({
    ...data,
    status: "PENDING",
    createdBy: userId,
  });

  await logAudit({
    entityName: "visits",
    entityId: visit._id,
    action: "CREATE",
    performedBy: userId,
    oldValues: null,
    newValues: visit.toObject(),
  });

  return visit.populate("visitor department gate preapprovedRequest");
};

export const checkInVisit = async (id, userId) => {
  const visit = await Visit.findById(id);
  if (!visit) throw new Error("Visit not found");

  if (visit.status !== "PENDING") {
    throw new Error("Visit already checked in or closed");
  }

  const oldValues = visit.toObject();

  visit.status = "IN_PROGRESS";
  visit.checkInTime = new Date();
  visit.updatedBy = userId;

  await visit.save();

  await logAudit({
    entityName: "visits",
    entityId: visit._id,
    action: "CHECK_IN",
    performedBy: userId,
    oldValues,
    newValues: visit.toObject(),
  });

  return visit.populate("visitor department gate");
};

export const checkOutVisit = async (id, userId) => {
  const visit = await Visit.findById(id);
  if (!visit) throw new Error("Visit not in progress");

  const oldValues = visit.toObject();

  visit.status = "COMPLETED";
  visit.checkOutTime = new Date();
  visit.updatedBy = userId;

  await visit.save();

  await logAudit({
    entityName: "visits",
    entityId: visit._id,
    action: "CHECK_OUT",
    performedBy: userId,
    oldValues,
    newValues: visit.toObject(),
  });

  return visit.populate("visitor department gate");
};

export const getActiveVisits = async () => {
  return Visit.find({ status: "IN_PROGRESS" })
    .populate("visitor", "first_name last_name phone")
    .populate("department", "name_en name_np")
    .populate("gate", "name")
    .sort({ checkInTime: -1 });
};

export const getAllVisits = async () => {
  return Visit.find()
    .populate("visitor department gate preapprovedRequest")
    .sort({ createdAt: -1 });
};
