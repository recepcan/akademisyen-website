
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";

import authRoutes from "./Routes/authRoutes.js";
import postsRoutes from "./Routes/postsRoutes.js";
import textsRoutes from "./Routes/textsRoutes.js";
import userRoutes from "./Routes/userRoutes.js";
import publicationRoutes from "./Routes/publicationRoutes.js";
import servicesRoutes from "./Routes/servicesRoutes.js";
import contactRoutes from "./Routes/contactRoutes.js";
import galeriRoutes from "./Routes/galeriRoutes.js";
import imageRoutes from "./Routes/imageRoutes.js";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://kocluksitesi-two.vercel.app/",
    ],
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

// MongoDB bağlantısı
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("DB error:", err));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/post", postsRoutes);
app.use("/api/text", textsRoutes);
app.use("/api/user", userRoutes);
app.use("/api/publication", publicationRoutes);
app.use("/api/service", servicesRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/image", galeriRoutes);
app.use("/api/images", imageRoutes);

// Error middleware
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    statusCode,
    message: err.message || "Internal server error",
  });
});

export default app;