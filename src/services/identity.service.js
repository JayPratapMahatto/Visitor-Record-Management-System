import VisitorDocument from "../models/visitorDocument.js";
import WatchlistEntry from "../models/watchlistEntry.js";

// ===============================
// Visitor Documents
// ===============================
export const createDocument = (data) => VisitorDocument.create(data);

export const getAllDocuments = () =>
  VisitorDocument.find()
    .populate("visitor verified_by", "first_name last_name email")
    .sort({ created_at: -1 });

export const getDocumentById = (id) =>
  VisitorDocument.findById(id).populate("visitor verified_by");

export const updateDocument = (id, data) =>
  VisitorDocument.findByIdAndUpdate(id, data, { new: true });

export const deleteDocument = (id) =>
  VisitorDocument.findByIdAndDelete(id);

// ===============================
// Watchlist
// ===============================
export const createWatchlist = (data) => WatchlistEntry.create(data);

export const getAllWatchlist = () =>
  WatchlistEntry.find()
    .populate("created_by", "name email")
    .sort({ created_at: -1 });

export const getWatchlistById = (id) =>
  WatchlistEntry.findById(id).populate("created_by");

export const updateWatchlist = (id, data) =>
  WatchlistEntry.findByIdAndUpdate(id, data, { new: true });

export const deleteWatchlist = (id) =>
  WatchlistEntry.findByIdAndDelete(id);
