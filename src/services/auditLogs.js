import AuditLog, { AUDIT_ACTIONS } from "../models/auditLog.js";

export const createAuditLog = async ({
  entityName,
  entityId,
  action,
  oldValues,
  newValues,
  performedBy,
  performedAt,
  sourceIp,
}) => {
  if (!AUDIT_ACTIONS.includes(action)) {
    throw new Error("Invalid audit action");
  }

  await AuditLog.create({
    entityName,
    entityId,
    action,
    oldValues,
    newValues,
    performedBy,
    performedAt: performedAt || new Date(),
    sourceIp,
  });
};

export const listAuditLogs = async (query) => {
  const {
    page = 1,
    limit = 20,
    entityName,
    entityId,
    action,
    dateFrom,
    dateTo,
  } = query;

  const pageNumber = Math.max(parseInt(page, 10) || 1, 1);
  const limitNumber = Math.min(Math.max(parseInt(limit, 10) || 20, 1), 200);

  const filters = {};

  if (entityName) {
    filters.entityName = entityName;
  }

  if (entityId) {
    filters.entityId = entityId;
  }

  if (action && AUDIT_ACTIONS.includes(action)) {
    filters.action = action;
  }

  if (dateFrom || dateTo) {
    filters.performedAt = {};
    if (dateFrom) {
      filters.performedAt.$gte = new Date(dateFrom);
    }
    if (dateTo) {
      filters.performedAt.$lte = new Date(dateTo);
    }
  }

  const logs = await AuditLog.find(filters)
    .sort({ performedAt: -1 })
    .skip((pageNumber - 1) * limitNumber)
    .limit(limitNumber);

  return logs;
};

