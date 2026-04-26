import mongoose from "mongoose";

const settingSchema = new mongoose.Schema(
  {
    whatsappNumber: {
      type: String,
      default: "",
    },
    whatsappCountryCode: {
      type: String,
      default: "91",
    },
    whatsappMessageTemplate: {
      type: String,
      required: true,
      default: "Hello, I am interested in your services for my event.",
    },
    heroVideoUrl: {
      type: String,
      default:
        "https://assets.mixkit.co/videos/preview/mixkit-grand-ballroom-with-chandeliers-and-tables-42790-large.mp4",
    },
    heroVideoRotation: {
      type: Number,
      default: 0,
      enum: [0, 90, 180, 270],
    },
  },
  { timestamps: true },
);

const Setting =
  mongoose.models.Setting || mongoose.model("Setting", settingSchema);

export default Setting;
