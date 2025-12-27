import { getAllMemberships, getMembershipByUserId } from '../models/Membership.js';
import { getUserById } from '../models/User.js';

export const getMembershipDetails = async (req, res) => {
  try {
    const { userId } = req.params;

    const membership = getMembershipByUserId(userId);
    const user = getUserById(userId);

    if (!membership || !user) {
      return res.json({
        user,
        membership: null,
        isPremium: false
      });
    }

    res.json({
      user,
      membership,
      isPremium: membership.status === 'active'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const upgradeMembership = async (req, res) => {
  try {
    const { userId, newPlan } = req.body;

    if (!userId || !newPlan) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const user = getUserById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      success: true,
      message: `Membership upgraded to ${newPlan}`,
      isPremium: true
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const downgradeMembership = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = getUserById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      success: true,
      message: 'Membership downgraded',
      isPremium: false
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
