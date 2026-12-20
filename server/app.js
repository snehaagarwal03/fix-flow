import express from "express";
import mongoose from "mongoose";
import { errorHandler } from "./middleware/errorHandler.js";
const app = express();
app.use(express.json());
app.get("/api/health", (req, res) =>
  res.json({
    status: "ok",
    database: mongoose.STATES[mongoose.connection.readyState] ?? "unknown",
  }),
);
app.use((req, res) => res.status(404).json({ error: "Not found" }));
app.use(errorHandler);
export default app;
