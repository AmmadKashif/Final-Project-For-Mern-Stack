import express from 'express';
import * as membershipController from '../controllers/membershipController.js';
import { verifyUser } from '../middleware/auth.js';

const router = express.Router();

// Protected routes
router.get('/details/:userId', verifyUser, membershipController.getMembershipDetails);
router.post('/upgrade', verifyUser, membershipController.upgradeMembership);
router.post('/downgrade/:userId', verifyUser, membershipController.downgradeMembership);

export default router;
