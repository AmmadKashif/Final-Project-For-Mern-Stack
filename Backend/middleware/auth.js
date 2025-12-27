import { getUserById } from '../models/User.js';

export function verifyUser(req, res, next) {
  try {
    const userId = req.headers['x-user-id'];
    if (!userId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    
    const user = getUserById(userId);
    if (!user) {
      return res.status(401).json({ error: 'User not found' });
    }
    
    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Authentication failed' });
  }
}

export function verifyAdmin(req, res, next) {
  try {
    const adminSecret = req.headers['x-admin-secret'];
    if (adminSecret !== process.env.ADMIN_SECRET) {
      return res.status(403).json({ error: 'Forbidden: Admin access required' });
    }
    next();
  } catch (error) {
    res.status(403).json({ error: 'Admin verification failed' });
  }
}

export function verifyPremium(req, res, next) {
  try {
    if (!req.user || !req.user.isPremium) {
      return res.status(403).json({ error: 'Premium membership required' });
    }
    next();
  } catch (error) {
    res.status(403).json({ error: 'Premium verification failed' });
  }
}
