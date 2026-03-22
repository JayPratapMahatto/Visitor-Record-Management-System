import { Schema, model } from "mongoose";

export const VISITOR_TYPES = Object.freeze([
  "CITIZEN",
  "VENDOR",
  "CONTRACTOR",
  "NGO",
  "POLICE",
  "OTHER",
]);

const visitorSchema = new Schema(
  {
    firstName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    lastName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    address: {
      type: String,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
      maxlength: 30,
    },
    visitorType: {
      type: String,
      enum: VISITOR_TYPES,
      required: true,
      default: "CITIZEN",
    },
  },
  {
    timestamps: true,
  }
);

visitorSchema.index({ phone: 1 });
visitorSchema.index({ lastName: 1, firstName: 1 });

const Visitor = model("Visitor", visitorSchema);

export default Visitor;

