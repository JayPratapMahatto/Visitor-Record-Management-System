import { Schema, model } from "mongoose";

const visitRouteSchema = new Schema(
  {
    visit: {
      type: Schema.Types.ObjectId,
      ref: "Visit",
      required: true,
    },
    fromDepartment: {
      type: Schema.Types.ObjectId,
      ref: "Department",
    },
    toDepartment: {
      type: Schema.Types.ObjectId,
      ref: "Department",
      required: true,
    },
    startedAt: {
      type: Date,
    },
    endedAt: {
      type: Date,
    },
    status: {
      type: String,
      trim: true,
      maxlength: 50,
      default: "IN_PROGRESS",
    },
    serviceCompleted: {
      type: Boolean,
      default: false,
    },
    handledByUser: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  }
);

visitRouteSchema.index({ visit: 1, startedAt: 1 });

const VisitRoute = model("VisitRoute", visitRouteSchema);

export default VisitRoute;

