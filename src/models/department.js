import { Schema, model } from "mongoose";

const departmentSchema = new Schema(
  {
    name_en: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },
    name_np: {
      type: String,
      trim: true,
    },
    code: {
      type: String,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true, 
  }
);

const Department = model("Department", departmentSchema);

export default Department;
