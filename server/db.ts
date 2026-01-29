import mongoose from "mongoose";

const DATABASE_URL = process.env.MONGODB_URI;

if (!DATABASE_URL) {
  throw new Error(
    "DATABASE_URL (MongoDB Connection String) must be set in your .env file",
  );
}

export async function connectDatabase() {
  try {
    // We await this so the caller knows when it's actually finished
    await mongoose.connect(DATABASE_URL!, { 
      family: 4,
      serverSelectionTimeoutMS: 5000 
    });
    console.log("✅ Connected to MongoDB Atlas");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err);
    process.exit(1); // Kill the process if we can't connect
  }
}

export const db = mongoose.connection;