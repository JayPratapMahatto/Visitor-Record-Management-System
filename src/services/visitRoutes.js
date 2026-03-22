import VisitRoute from "../models/visitRoute.js";
import NotFoundError from "../errors/not-found-error.js";

export const createVisitRoute = async (data) => {
  const route = await VisitRoute.create(data);
  return route;
};

export const findAllVisitRoutes = async (query) => {
  const {
    page = 1,
    limit = 10,
    visit,
    fromDepartment,
    toDepartment,
    status,
  } = query;

  const pageNumber = Math.max(parseInt(page, 10) || 1, 1);
  const limitNumber = Math.min(Math.max(parseInt(limit, 10) || 10, 1), 100);

  const filters = {};

  if (visit) {
    filters.visit = visit;
  }
  if (fromDepartment) {
    filters.fromDepartment = fromDepartment;
  }
  if (toDepartment) {
    filters.toDepartment = toDepartment;
  }
  if (status) {
    filters.status = status;
  }

  const routes = await VisitRoute.find(filters)
    .populate("visit fromDepartment toDepartment handledByUser")
    .skip((pageNumber - 1) * limitNumber)
    .limit(limitNumber)
    .sort({ createdAt: -1 });

  return routes;
};

export const findVisitRouteById = async (id) => {
  const route = await VisitRoute.findById(id).populate(
    "visit fromDepartment toDepartment handledByUser"
  );
  if (!route) {
    throw new NotFoundError("Visit route not found");
  }
  return route;
};

export const updateVisitRoute = async (id, data) => {
  const route = await VisitRoute.findByIdAndUpdate(id, data, {
    new: true,
  });
  if (!route) {
    throw new NotFoundError("Visit route not found");
  }
  return route;
};

export const deleteVisitRoute = async (id) => {
  const route = await VisitRoute.findByIdAndDelete(id);
  if (!route) {
    throw new NotFoundError("Visit route not found");
  }
  return route;
};

