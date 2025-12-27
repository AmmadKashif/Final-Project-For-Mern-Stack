import express from 'express';
import * as adminController from '../controllers/adminController.js';
import { verifyAdmin } from '../middleware/auth.js';

const router = express.Router();

// Admin routes with admin verification
router.get('/dashboard', verifyAdmin, adminController.getDashboardStats);
router.get('/users', verifyAdmin, adminController.getAllUsers);
router.get('/user/:userId', verifyAdmin, adminController.getUserDetails);
router.get('/memberships', verifyAdmin, adminController.getAllMemberships);
router.get('/analytics/revenue', verifyAdmin, adminController.getRevenueAnalytics);

// Admin user management
router.put('/user/:userId/toggle-premium', verifyAdmin, adminController.toggleUserPremiumStatus);
router.delete('/user/:userId', verifyAdmin, adminController.deleteUser);

export default router;
