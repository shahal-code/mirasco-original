import mongoose from "mongoose";

const reelSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: false,
    },
    videoUrl: {
      type: String,
      required: true,
    },
    thumbnail: {
      url: { type: String, required: false },
      public_id: { type: String, required: false },
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);

const Reel = mongoose.models.Reel || mongoose.model("Reel", reelSchema);

export default Reel;
