import { v4 as uuidv4 } from 'uuid';
import { addUser, getUserByEmail, updateUser } from '../models/User.js';

export const registerUser = async (req, res) => {
  try {
    const { email, name, clerkId } = req.body;

    if (!email || !name || !clerkId) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const existingUser = getUserByEmail(email);
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }

    const userId = uuidv4();
    const newUser = {
      id: userId,
      clerkId,
      email,
      name,
      isPremium: false,
      createdAt: new Date()
    };

    addUser(newUser);
    res.status(201).json({ success: true, user: newUser });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, clerkId } = req.body;

    if (!email || !clerkId) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const user = getUserByEmail(email);
    if (!user) {
      return res.status(400).json({ error: 'User not found' });
    }

    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getUserProfile = async (req, res) => {
  try {
    const { userId } = req.params;
    const user = req.user;

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateUserProfile = async (req, res) => {
  try {
    const { userId } = req.params;
    const updates = req.body;

    const updatedUser = updateUser(userId, updates);
    if (!updatedUser) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ success: true, user: updatedUser });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const logoutUser = async (req, res) => {
  try {
    // Clerk handles logout on the frontend
    res.json({ success: true, message: 'Logged out successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
