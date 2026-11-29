
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import authRoutes from "./routes/authRoutes.js";
import dns from "node:dns";
import orderRoutes from "./routes/orderRoutes.js";
import adminOrderRoutes from "./routes/adminOrderRoutes.js";
import trackingRoutes from "./routes/trackingRoutes.js";
dns.setServers(["8.8.8.8", "8.8.4.4"]);
const app = express();

app.use(helmet());

app.use(cors({
  origin: process.env.CLIENT_URL || "https://junction-6sxrpa7p4-devloperdeepanshus-projects.vercel.app/",
  credentials: true
}));
app.use(express.json({ limit: "1mb" }));

app.use(express.urlencoded({
  extended: true,
  limit: "1mb"
}));

app.use("/api", rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  standardHeaders: "draft-7",
  legacyHeaders: false
}));

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Restaurant API is running"
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/admin/orders", adminOrderRoutes);
app.use("/api/track-order", trackingRoutes);
export default app;
