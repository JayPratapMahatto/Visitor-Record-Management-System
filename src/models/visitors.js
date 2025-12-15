import { Schema, model } from "mongoose";

const visitorSchema = new Schema(
  {
    first_name: {
      type: String,
      required: true,
      trim: true,
    },
    last_name: {
      type: String,
      required: true,
      trim: true,
    },
    address: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    visitor_type: {
      type: String,
      enum: ["CITIZEN", "VENDOR", "CONTRACTOR", "NGO", "POLICE", "OTHER"],
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const Visitor = model("Visitor", visitorSchema);

export default Visitor;
