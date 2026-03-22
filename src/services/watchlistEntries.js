import WatchlistEntry from "../models/watchlistEntry.js";
import NotFoundError from "../errors/not-found-error.js";

export const createWatchlistEntry = async (data) => {
  const entry = await WatchlistEntry.create(data);
  return entry;
};

export const findAllWatchlistEntries = async (query) => {
  const {
    page = 1,
    limit = 10,
    fullName,
    citizenshipNo,
    isActive,
  } = query;

  const pageNumber = Math.max(parseInt(page, 10) || 1, 1);
  const limitNumber = Math.min(Math.max(parseInt(limit, 10) || 10, 1), 100);

  const filters = {};

  if (fullName) {
    filters.fullName = new RegExp(fullName, "i");
  }
  if (citizenshipNo) {
    filters.citizenshipNo = citizenshipNo;
  }
  if (typeof isActive !== "undefined") {
    if (isActive === "true" || isActive === true) filters.isActive = true;
    if (isActive === "false" || isActive === false) filters.isActive = false;
  }

  const entries = await WatchlistEntry.find(filters)
    .populate("createdBy")
    .skip((pageNumber - 1) * limitNumber)
    .limit(limitNumber)
    .sort({ createdAt: -1 });

  return entries;
};

export const findWatchlistEntryById = async (id) => {
  const entry = await WatchlistEntry.findById(id).populate("createdBy");
  if (!entry) {
    throw new NotFoundError("Watchlist entry not found");
  }
  return entry;
};

export const updateWatchlistEntry = async (id, data) => {
  const entry = await WatchlistEntry.findByIdAndUpdate(id, data, {
    new: true,
  });
  if (!entry) {
    throw new NotFoundError("Watchlist entry not found");
  }
  return entry;
};

export const deleteWatchlistEntry = async (id) => {
  const entry = await WatchlistEntry.findByIdAndDelete(id);
  if (!entry) {
    throw new NotFoundError("Watchlist entry not found");
  }
  return entry;
};

