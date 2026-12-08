import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import path from 'path';
import { fileURLToPath } from 'url';

import authRoutes from './Routes/authRoutes.js';
import postsRoutes from './Routes/postsRoutes.js';
import textsRoutes from './Routes/textsRoutes.js';
import userRoutes from './Routes/userRoutes.js';
import publicationRoutes from './Routes/publicationRoutes.js';
import servicesRoutes from './Routes/servicesRoutes.js';
import contactRoutes from './Routes/contactRoutes.js';
import galeriRoutes from './Routes/galeriRoutes.js';
import imageRoutes from './Routes/imageRoutes.js';

dotenv.config();

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// MongoDB bağlantısı
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('mongodb connected');
  })
  .catch((err) => {
    console.log('db error', err);
  });

// Middleware
app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: 'http://localhost:5173',
    credentials: true,
  })
);

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/post', postsRoutes);
app.use('/api/text', textsRoutes);
app.use('/api/user', userRoutes);
app.use('/api/publication', publicationRoutes);
app.use('/api/service', servicesRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/image', galeriRoutes);
app.use('/api/images', imageRoutes);

// Tanımlanmamış API adresleri için JSON yanıtı
app.use('/api', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint bulunamadı.',
  });
});

// Production ortamında frontend dosyalarını sun
if (process.env.NODE_ENV === 'production') {
const distPath = path.resolve(__dirname, '..', 'client', 'dist');
  app.use(express.static(distPath));

  app.use((req, res, next) => {
    if (req.method !== 'GET') {
      return next();
    }

    res.sendFile(path.join(distPath, 'index.html'), (err) => {
      if (err) next(err);
    });
  });
}

// Genel hata yönetimi
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || 'internal server error';

  res.status(statusCode).json({
    success: false,
    statusCode,
    message,
  });
});

// Server
app.listen(process.env.PORT || 5000, () => {
  console.log(`server is running on port ${process.env.PORT || 5000}`);
});