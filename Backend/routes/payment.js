import express from 'express';
import * as paymentController from '../controllers/paymentController.js';
import { verifyUser } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/pricing', paymentController.getPricingPlans);
router.post('/webhook', paymentController.handleWebhook);

// Protected routes
router.post('/create-payment-intent', verifyUser, paymentController.createPaymentIntent);
router.post('/create-subscription', verifyUser, paymentController.createSubscription);
router.get('/membership/:userId', verifyUser, paymentController.getMembership);
router.post('/cancel-subscription/:membershipId', verifyUser, paymentController.cancelSubscription);

export default router;
