import NotificationLog, {
  NOTIFICATION_TYPES,
  NOTIFICATION_STATUSES,
} from "../models/notificationLog.js";

export const logNotification = async ({
  notificationType,
  channelAddress,
  messageTitle,
  messageBody,
  status = "PENDING",
  errorMessage,
  visit,
  preapprovedRequest,
  sentBy,
  sentAt,
}) => {
  if (!NOTIFICATION_TYPES.includes(notificationType)) {
    throw new Error("Invalid notification type");
  }

  if (!NOTIFICATION_STATUSES.includes(status)) {
    throw new Error("Invalid notification status");
  }

  const log = await NotificationLog.create({
    notificationType,
    channelAddress,
    messageTitle,
    messageBody,
    status,
    errorMessage,
    visit,
    preapprovedRequest,
    sentBy,
    sentAt,
  });

  return log;
};

export const listNotificationLogs = async (query) => {
  const {
    page = 1,
    limit = 20,
    notificationType,
    status,
    visit,
    preapprovedRequest,
  } = query;

  const pageNumber = Math.max(parseInt(page, 10) || 1, 1);
  const limitNumber = Math.min(Math.max(parseInt(limit, 10) || 20, 1), 200);

  const filters = {};

  if (notificationType && NOTIFICATION_TYPES.includes(notificationType)) {
    filters.notificationType = notificationType;
  }

  if (status && NOTIFICATION_STATUSES.includes(status)) {
    filters.status = status;
  }

  if (visit) {
    filters.visit = visit;
  }

  if (preapprovedRequest) {
    filters.preapprovedRequest = preapprovedRequest;
  }

  const logs = await NotificationLog.find(filters)
    .sort({ createdAt: -1 })
    .skip((pageNumber - 1) * limitNumber)
    .limit(limitNumber);

  return logs;
};

