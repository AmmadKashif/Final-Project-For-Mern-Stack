import express from 'express';
import * as authController from '../controllers/authController.js';
import { verifyUser } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.post('/register', authController.registerUser);
router.post('/login', authController.loginUser);
router.post('/logout', authController.logoutUser);

// Protected routes
router.get('/profile/:userId', verifyUser, authController.getUserProfile);
router.put('/profile/:userId', verifyUser, authController.updateUserProfile);

export default router;
