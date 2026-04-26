/**
 * Run this script once to create the admin user in MongoDB.
 * Usage: node seed-admin.mjs
 */

import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { readFileSync } from "fs";
import { resolve } from "path";

// Read .env.local manually
const envPath = resolve(".env.local");
const envFile = readFileSync(envPath, "utf-8");
const env = Object.fromEntries(
  envFile
    .split("\n")
    .filter((line) => line.trim() && !line.startsWith("#"))
    .map((line) => line.split("=").map((s) => s.trim()))
    .filter(([k, v]) => k && v)
    .map(([k, ...rest]) => [k, rest.join("=")])
);

const MONGODB_URI = env.MONGODB_URI || "mongodb://localhost:27017/mirasco";
const ADMIN_EMAIL = env.ADMIN_EMAIL || "admin@mirasco.com";
const ADMIN_PASSWORD = env.ADMIN_PASSWORD || "admin";

const adminSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
  },
  { timestamps: true }
);

const Admin = mongoose.models.Admin || mongoose.model("Admin", adminSchema);

async function seed() {
  console.log("🔌 Connecting to MongoDB:", MONGODB_URI);
  await mongoose.connect(MONGODB_URI, { bufferCommands: false });

  const existing = await Admin.findOne({ email: ADMIN_EMAIL });
  if (existing) {
    console.log("✅ Admin user already exists:", ADMIN_EMAIL);
  } else {
    const hashed = await bcrypt.hash(ADMIN_PASSWORD, 10);
    await Admin.create({ email: ADMIN_EMAIL, password: hashed });
    console.log("✅ Admin user created!");
    console.log("   Email:   ", ADMIN_EMAIL);
    console.log("   Password:", ADMIN_PASSWORD);
  }

  await mongoose.disconnect();
  console.log("🔌 Disconnected. Done.");
}

seed().catch((err) => {
  console.error("❌ Seed failed:", err.message);
  process.exit(1);
});
