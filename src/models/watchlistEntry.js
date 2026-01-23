import { Schema, model } from "mongoose";

const watchlistSchema = new Schema(
  {
    full_name: {
      type: String,
      required: true,
      trim: true,
    },
    citizenship_no: {
      type: String,
      required: true,
      trim: true,
    },
    reason: {
      type: String,
    },
    is_active: {
      type: Boolean,
      default: true,
    },
    created_by: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

export default model("WatchlistEntry", watchlistSchema);
