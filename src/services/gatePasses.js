import GatePass from "../models/gatePass.js";
import NotFoundError from "../errors/not-found-error.js";

export const createGatePass = async (data) => {
  const pass = await GatePass.create(data);
  return pass;
};

export const findAllGatePasses = async (query) => {
  const {
    page = 1,
    limit = 10,
    visit,
    department,
    authorizedPerson,
  } = query;

  const pageNumber = Math.max(parseInt(page, 10) || 1, 1);
  const limitNumber = Math.min(Math.max(parseInt(limit, 10) || 10, 1), 100);

  const filters = {};

  if (visit) {
    filters.visit = visit;
  }

  if (department) {
    filters.department = department;
  }

  if (authorizedPerson) {
    filters.authorizedPerson = authorizedPerson;
  }

  const passes = await GatePass.find(filters)
    .populate("visit department authorizedPerson printedBy")
    .skip((pageNumber - 1) * limitNumber)
    .limit(limitNumber)
    .sort({ createdAt: -1 });

  return passes;
};

export const findGatePassById = async (id) => {
  const pass = await GatePass.findById(id).populate(
    "visit department authorizedPerson printedBy"
  );
  if (!pass) {
    throw new NotFoundError("Gate pass not found");
  }
  return pass;
};

export const updateGatePass = async (id, data) => {
  const pass = await GatePass.findByIdAndUpdate(id, data, {
    new: true,
  });
  if (!pass) {
    throw new NotFoundError("Gate pass not found");
  }
  return pass;
};

export const deleteGatePass = async (id) => {
  const pass = await GatePass.findByIdAndDelete(id);
  if (!pass) {
    throw new NotFoundError("Gate pass not found");
  }
  return pass;
};

