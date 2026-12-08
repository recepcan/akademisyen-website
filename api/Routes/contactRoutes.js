import express from 'express';
import {
  sendMessage,
  getMessages,
  markMessageAsRead,
  deleteMessage,
} from '../Controller/contactController.js';

import { verifyToken } from '../utils/verifyToken.js';
import { verifyAdmin } from '../utils/verifyAdmin.js';

const router = express.Router();

// Herkese açık iletişim formu
router.post('/message', sendMessage);

// Sadece yöneticinin erişebileceği işlemler
router.get('/messages', verifyToken, verifyAdmin, getMessages);
router.put('/messages/:id/read', verifyToken, verifyAdmin, markMessageAsRead);
router.delete('/messages/:id', verifyToken, verifyAdmin, deleteMessage);

export default router;