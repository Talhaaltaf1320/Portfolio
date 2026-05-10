import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import { connectDB } from "../config/db.js";
import User from "../models/User.js";

dotenv.config();

async function seed() {
  await connectDB();
  const existing = await User.findOne({ email: process.env.ADMIN_EMAIL });
  if (existing) {
    console.log("Admin already exists");
    process.exit(0);
  }

  const hashed = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);
  await User.create({ email: process.env.ADMIN_EMAIL, password: hashed, role: "admin" });
  console.log("Admin user seeded");
  process.exit(0);
}

seed();
