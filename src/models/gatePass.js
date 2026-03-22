import { Schema, model } from "mongoose";

const gatePassSchema = new Schema(
  {
    visit: {
      type: Schema.Types.ObjectId,
      ref: "Visit",
      required: true,
    },
    passNumber: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
      unique: true,
    },
    qrCodeValue: {
      type: String,
      trim: true,
      maxlength: 255,
    },
    department: {
      type: Schema.Types.ObjectId,
      ref: "Department",
      required: true,
    },
    authorizedPerson: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    validFrom: {
      type: Date,
      required: true,
    },
    validTo: {
      type: Date,
      required: true,
    },
    printedAt: {
      type: Date,
    },
    printedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  }
);

gatePassSchema.index({ passNumber: 1 }, { unique: true });
gatePassSchema.index({ visit: 1 });

const GatePass = model("GatePass", gatePassSchema);

export default GatePass;

