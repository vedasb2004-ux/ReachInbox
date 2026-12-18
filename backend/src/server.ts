
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import { connectDB } from "./config/db";
import { connectElasticsearch } from "./config/elasticsearch";
import { redisConnection } from "./config/redis";

import emailRoutes from "./routes/email.routes";
import { errorMiddleware } from "./middleware/error.middleware";

import "./workers/email.worker";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "ReachInbox backend is running"
  });
});

app.use("/api/emails", emailRoutes);

app.use(errorMiddleware);

const PORT = Number(process.env.PORT || 5000);

const startServer = async () => {
  try {
    await connectDB();

    await redisConnection.ping();
    console.log("Redis connected successfully");

    await connectElasticsearch();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Server startup failed:", error);
    process.exit(1);
  }
};

startServer();
