import mongoose from "mongoose";
export async function connectDB(uri) {
  if (!uri) {
    console.warn("MongoDB not configured. Running without a database.");
    return;
  }
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 8000 });
    console.log("MongoDB connected");
  } catch {
    console.error(
      "MongoDB connection failed. Check server/.env and Atlas access.",
    );
  }
}
