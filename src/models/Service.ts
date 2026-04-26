import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    tag: {
      type: String, // e.g. "Architecture", "Sound"
      default: "Premium Experience",
    },
    image: {
      url: { type: String, required: true },
      public_id: { type: String, required: true },
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);

const Service =
  mongoose.models.Service || mongoose.model("Service", serviceSchema);

export default Service;
