import { body, param } from "express-validator";

// ===============================
// Visitor Document Validators
// ===============================

export const createDocumentValidator = [
  body("visitor_id").notEmpty().withMessage("Visitor ID is required"),
  body("document_type")
    .isIn(["CITIZENSHIP", "DRIVING_LICENSE", "PASSPORT", "OTHER"])
    .withMessage("Invalid document type"),
  body("document_number").notEmpty().withMessage("Document number is required"),
];

export const updateDocumentValidator = [
  param("id").notEmpty().withMessage("Document ID is required"),
  body("verified").optional().isBoolean().withMessage("Verified must be boolean"),
];

export const deleteVisitorDocValidator = [
  param("id").notEmpty().withMessage("Document ID is required"),
];

// ===============================
// Watchlist Validators
// ===============================

export const createWatchlistValidator = [
  body("full_name").notEmpty().withMessage("Full name is required"),
  body("citizenship_no").notEmpty().withMessage("Citizenship number is required"),
];

export const updateWatchlistValidator = [
  param("id").notEmpty().withMessage("Watchlist entry ID is required"),
  body("is_active").optional().isBoolean().withMessage("is_active must be boolean"),
];

export const deleteWatchlistValidator = [
  param("id").notEmpty().withMessage("Watchlist entry ID is required"),
];
