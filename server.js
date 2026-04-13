const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
require("dotenv").config();
require("./db");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// Routes
const notificationRoutes = require("./routes/notificationRoutes");
app.use("/api/notifications", notificationRoutes);

// Create HTTP server
const server = http.createServer(app);

// ✅ Initialize socket.io FIRST
const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

// ✅ Make io available globally
app.set("io", io);

// ✅ Socket connection
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // Join room (user-specific)
  socket.on("join", (userId) => {
    socket.join(userId.toString());
    console.log(`User ${userId} joined`);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

// Test route
app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

// Start server
const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});