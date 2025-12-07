import express from 'express';
import { verifyToken } from '../middleware/auth.js';
import { getCurrentUser, syncUser } from '../controllers/authController.js';

const router = express.Router();

// Get current user profile
router.get('/me', verifyToken, getCurrentUser);

// Sync user data (called after Firebase authentication)
router.post('/sync', verifyToken, syncUser);

export default router;
