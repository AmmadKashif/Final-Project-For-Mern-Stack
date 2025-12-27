import Stripe from 'stripe';
import { v4 as uuidv4 } from 'uuid';
import { addMembership, getMembershipByUserId, updateMembership } from '../models/Membership.js';
import { updateUser } from '../models/User.js';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const createPaymentIntent = async (req, res) => {
  try {
    const { amount, planType, userId } = req.body;

    if (!amount || !planType || !userId) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100),
      currency: 'usd',
      metadata: {
        userId,
        planType
      }
    });

    res.json({
      success: true,
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const createSubscription = async (req, res) => {
  try {
    const { userId, priceId, plan } = req.body;

    if (!userId || !priceId || !plan) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Create a subscription (Note: In production, you'd need to create a Stripe customer first)
    const membershipId = uuidv4();
    const membership = {
      id: membershipId,
      userId,
      plan,
      status: 'active',
      stripeSubscriptionId: `sub_${uuidv4()}`,
      startDate: new Date(),
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days trial
    };

    addMembership(membership);
    updateUser(userId, { isPremium: true });

    res.status(201).json({
      success: true,
      membership,
      message: 'Subscription created successfully'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getMembership = async (req, res) => {
  try {
    const { userId } = req.params;

    const membership = getMembershipByUserId(userId);
    if (!membership) {
      return res.status(404).json({ error: 'Membership not found' });
    }

    res.json(membership);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const cancelSubscription = async (req, res) => {
  try {
    const { membershipId } = req.params;

    const membership = updateMembership(membershipId, {
      status: 'cancelled',
      endDate: new Date()
    });

    if (!membership) {
      return res.status(404).json({ error: 'Membership not found' });
    }

    res.json({
      success: true,
      message: 'Subscription cancelled successfully',
      membership
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const handleWebhook = async (req, res) => {
  const sig = req.headers['stripe-signature'];

  try {
    // Note: In production, verify the signature
    const event = req.body;

    // Handle different event types
    switch (event.type) {
      case 'payment_intent.succeeded':
        console.log('Payment succeeded:', event.data.object);
        break;
      case 'customer.subscription.deleted':
        console.log('Subscription cancelled:', event.data.object);
        break;
      default:
        console.log(`Unhandled event type ${event.type}`);
    }

    res.json({ received: true });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const getPricingPlans = async (req, res) => {
  try {
    const plans = [
      {
        id: 'basic',
        name: 'Basic',
        price: 9.99,
        features: ['Access to all courses', 'Community forum', 'Email support']
      },
      {
        id: 'premium',
        name: 'Premium',
        price: 29.99,
        features: ['All Basic features', 'Priority support', 'Certifications', 'One-on-one mentoring']
      },
      {
        id: 'enterprise',
        name: 'Enterprise',
        price: 99.99,
        features: ['All Premium features', 'Custom training', 'Dedicated account manager', 'API access']
      }
    ];

    res.json(plans);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
