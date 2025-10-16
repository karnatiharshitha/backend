import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import authRoutes from "./routes/auth";
import farmerRoutes from "./routes/farmers";
import productRoutes from "./routes/products";
import orderRoutes from "./routes/orders";
import reviewRoutes from "./routes/reviews";
import adoptionRoutes from "./routes/adoptions";
import messageRoutes from "./routes/messages";
import voiceRoutes from "./routes/voice";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const UPLOAD_DIR = process.env.UPLOAD_DIR || path.join(process.cwd(), "uploads");
app.use("/uploads", express.static(UPLOAD_DIR));

// routes
app.use("/api/auth", authRoutes);
app.use("/api/farmers", farmerRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/adoptions", adoptionRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/voice", voiceRoutes);

// health
app.get("/api/health", (req, res) => res.json({ ok: true }));

export default app;
