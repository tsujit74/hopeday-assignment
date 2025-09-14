import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import destinationRoutes from "./routes/destinationRoutes";
import hotelRoutes from "./routes/hotelRoutes";
import { connectDB } from "./config/db";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: "2mb" }));

const MONGO_URI =
  process.env.MONGO_URI || "mongodb://127.0.0.1:27017/hopday";
const PORT = process.env.PORT || 5000;

connectDB(MONGO_URI);

app.use("/api/destinations", destinationRoutes);
app.use("/api/hotels", hotelRoutes);

app.get("/", (_req, res) => res.send("Assignment backend is running"));

app.listen(PORT, () =>
  console.log(`Server running at http://localhost:${PORT}`)
);
