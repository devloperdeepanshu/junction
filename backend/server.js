
import dotenv from "dotenv";
dotenv.config();

import dns from "node:dns";
import http from "node:http";
import jwt from "jsonwebtoken";
import { Server } from "socket.io";

import app from "./App.js";
import connectDB from "./config/db.js";
import { corsOriginValidator } from "./config/cors.js";
import User from "./models/User.js";
import Order from "./models/Order.js";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const PORT = process.env.PORT || 5000;
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: corsOriginValidator,
    methods: ["GET", "POST"],
    credentials: true
  }
}); 

app.set("io", io);

io.use(async (socket, next) => {
  try {
    const token = socket.handshake.auth?.token;

    if (!token) {
      return next(new Error("Authentication required."));
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);

    if (!user || !user.isActive || user.role !== "owner") {
      return next(new Error("Unauthorized."));
    }

    socket.user = user;
    next();
  } catch {
    next(new Error("Invalid authentication."));
  }
});

io.on("connection", (socket) => {
  socket.join("owner-orders");
  console.log("Authenticated owner connected:", socket.id);

  socket.on("join-order", async ({ orderId, trackingToken } = {}) => {
    try {
      if (!orderId || !trackingToken) return;

      const order = await Order.findOne({
        _id: orderId,
        trackingToken
      }).select("+trackingToken");

      if (order) {
        socket.join(`order:${order._id}`);
      }
    } catch {
      // Invalid tracking request: do not join a room.
    }
  });
});

async function startServer() {
  await connectDB();

  server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
