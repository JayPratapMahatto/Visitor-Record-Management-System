import VisitorDocument from "../models/visitorDocument.js";
import NotFoundError from "../errors/not-found-error.js";

export const createVisitorDocument = async (data) => {
  const doc = await VisitorDocument.create(data);
  return doc;
};

export const findAllVisitorDocuments = async (query) => {
  const {
    page = 1,
    limit = 10,
    visitor,
    documentType,
    verified,
  } = query;

  const pageNumber = Math.max(parseInt(page, 10) || 1, 1);
  const limitNumber = Math.min(Math.max(parseInt(limit, 10) || 10, 1), 100);

  const filters = {};

  if (visitor) {
    filters.visitor = visitor;
  }
  if (documentType) {
    filters.documentType = documentType;
  }
  if (typeof verified !== "undefined") {
    if (verified === "true" || verified === true) filters.verified = true;
    if (verified === "false" || verified === false) filters.verified = false;
  }

  const docs = await VisitorDocument.find(filters)
    .populate("visitor verifiedBy")
    .skip((pageNumber - 1) * limitNumber)
    .limit(limitNumber)
    .sort({ createdAt: -1 });

  return docs;
};

export const findVisitorDocumentById = async (id) => {
  const doc = await VisitorDocument.findById(id).populate(
    "visitor verifiedBy"
  );
  if (!doc) {
    throw new NotFoundError("Visitor document not found");
  }
  return doc;
};

export const updateVisitorDocument = async (id, data) => {
  const doc = await VisitorDocument.findByIdAndUpdate(id, data, {
    new: true,
  });
  if (!doc) {
    throw new NotFoundError("Visitor document not found");
  }
  return doc;
};

export const deleteVisitorDocument = async (id) => {
  const doc = await VisitorDocument.findByIdAndDelete(id);
  if (!doc) {
    throw new NotFoundError("Visitor document not found");
  }
  return doc;
};

