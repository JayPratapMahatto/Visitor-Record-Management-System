import { Schema, model } from "mongoose";

const watchlistEntrySchema = new Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },
    citizenshipNo: {
      type: String,
      trim: true,
      maxlength: 100,
    },
    reason: {
      type: String,
      trim: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

watchlistEntrySchema.index({ fullName: 1 });
watchlistEntrySchema.index({ citizenshipNo: 1 });
watchlistEntrySchema.index({ isActive: 1 });

const WatchlistEntry = model("WatchlistEntry", watchlistEntrySchema);

export default WatchlistEntry;

