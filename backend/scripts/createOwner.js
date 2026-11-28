
import dotenv from "dotenv";
dotenv.config();
import dns from "node:dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);

import mongoose from "mongoose";
import connectDB from "../config/db.js";
import User from "../models/User.js";

async function createOwner() {
  try {
    const { OWNER_NAME, OWNER_EMAIL, OWNER_PASSWORD } = process.env;

    if (!OWNER_NAME || !OWNER_EMAIL || !OWNER_PASSWORD) {
      throw new Error("OWNER_NAME, OWNER_EMAIL and OWNER_PASSWORD are required.");
    }

    if (OWNER_PASSWORD.length < 12) {
      throw new Error("Owner password must be at least 12 characters.");
    }

    await connectDB();

    const email = OWNER_EMAIL.trim().toLowerCase();

    const existingOwner = await User.findOne({ email });

    if (existingOwner) {
      console.log("Owner account already exists. No changes made.");
      return;
    }

    const owner = await User.create({
      name: OWNER_NAME.trim(),
      email,
      password: OWNER_PASSWORD,
      role: "owner"
    });

    console.log("Owner account created:", owner.email);
  } catch (error) {
    console.error("Owner creation failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

createOwner();
