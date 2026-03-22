import { Schema, model } from "mongoose";

export const DOCUMENT_TYPES = Object.freeze([
  "CITIZENSHIP",
  "DRIVING_LICENSE",
  "PASSPORT",
  "OTHER",
]);

const visitorDocumentSchema = new Schema(
  {
    visitor: {
      type: Schema.Types.ObjectId,
      ref: "Visitor",
      required: true,
    },
    documentType: {
      type: String,
      enum: DOCUMENT_TYPES,
      required: true,
    },
    documentNumber: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },
    filePath: {
      type: String,
      trim: true,
      maxlength: 255,
    },
    verified: {
      type: Boolean,
      default: false,
    },
    verifiedAt: {
      type: Date,
    },
    verifiedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  }
);

visitorDocumentSchema.index({ visitor: 1, documentType: 1 });
visitorDocumentSchema.index({ documentNumber: 1 });

const VisitorDocument = model("VisitorDocument", visitorDocumentSchema);

export default VisitorDocument;

