import { users } from '../models/User.js';
import { memberships } from '../models/Membership.js';

export const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = Object.keys(users).length;
    const premiumUsers = Object.values(users).filter(u => u.isPremium).length;
    const totalRevenue = Object.values(memberships)
      .filter(m => m.status === 'active')
      .reduce((sum, m) => {
        const planPrices = { basic: 9.99, premium: 29.99, enterprise: 99.99 };
        return sum + (planPrices[m.plan] || 0);
      }, 0);

    res.json({
      totalUsers,
      premiumUsers,
      freeUsers: totalUsers - premiumUsers,
      totalRevenue: totalRevenue.toFixed(2),
      activeMemberships: Object.values(memberships).filter(m => m.status === 'active').length,
      timestamp: new Date()
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const allUsers = Object.values(users);
    res.json({
      total: allUsers.length,
      users: allUsers
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getUserDetails = async (req, res) => {
  try {
    const { userId } = req.params;
    const user = users[userId];

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const membership = Object.values(memberships).find(m => m.userId === userId);

    res.json({
      user,
      membership: membership || null
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getAllMemberships = async (req, res) => {
  try {
    const allMemberships = Object.values(memberships);
    res.json({
      total: allMemberships.length,
      memberships: allMemberships
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const toggleUserPremiumStatus = async (req, res) => {
  try {
    const { userId } = req.params;
    const user = users[userId];

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    user.isPremium = !user.isPremium;
    res.json({
      success: true,
      message: `User premium status set to ${user.isPremium}`,
      user
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!users[userId]) {
      return res.status(404).json({ error: 'User not found' });
    }

    delete users[userId];
    res.json({ success: true, message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getRevenueAnalytics = async (req, res) => {
  try {
    const plans = { basic: 9.99, premium: 29.99, enterprise: 99.99 };
    const analytics = {};

    Object.values(memberships).forEach(m => {
      if (m.status === 'active') {
        if (!analytics[m.plan]) {
          analytics[m.plan] = { count: 0, revenue: 0 };
        }
        analytics[m.plan].count += 1;
        analytics[m.plan].revenue += plans[m.plan] || 0;
      }
    });

    res.json({
      analytics,
      totalActiveSubscriptions: Object.values(memberships).filter(m => m.status === 'active').length,
      totalRevenue: Object.values(analytics).reduce((sum, plan) => sum + plan.revenue, 0).toFixed(2)
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
