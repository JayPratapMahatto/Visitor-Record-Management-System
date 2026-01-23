import { Schema, model } from "mongoose";

const visitorDocumentSchema = new Schema(
  {
    visitor: {
      type: Schema.Types.ObjectId,
      ref: "Visitor",
      required: true,
    },
    document_type: {
      type: String,
      enum: ["CITIZENSHIP", "DRIVING_LICENSE", "PASSPORT", "OTHER"],
      required: true,
    },
    document_number: {
      type: String,
      required: true,
      trim: true,
    },
    file_path: {
      type: String,
    },
    verified: {
      type: Boolean,
      default: false,
    },
    verified_at: Date,
    verified_by: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

export default model("VisitorDocument", visitorDocumentSchema);
