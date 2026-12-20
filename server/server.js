import dotenv from "dotenv";
import app from "./app.js";
import { connectDB } from "./config/db.js";
dotenv.config({ quiet: true, path: new URL("./.env", import.meta.url) });
const port = Number(process.env.PORT || 5001);
if (!Number.isInteger(port) || port < 1 || port > 65535)
  throw new Error("Invalid PORT");
app.listen(port, "127.0.0.1", (error) => {
  if (error) {
    console.error("Cannot start Express on port", port, error.code);
    process.exitCode = 1;
    return;
  }
  console.log("Express listening on http://localhost:" + port);
  connectDB(process.env.MONGODB_URI);
});
