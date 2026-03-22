import { Schema, model } from "mongoose";

const departmentSchema = new Schema(
  {
    nameEn: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },
    nameNp: {
      type: String,
      trim: true,
      maxlength: 150,
    },
    code: {
      type: String,
      required: true,
      trim: true,
      maxlength: 50,
      unique: true,
    },
    description: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

departmentSchema.index({ code: 1 }, { unique: true });
departmentSchema.index({ nameEn: 1 });

const Department = model("Department", departmentSchema);

export default Department;

