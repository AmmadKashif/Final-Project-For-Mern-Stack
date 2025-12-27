// User model structure (using memory storage for demo, can be replaced with MongoDB)
export const users = {};

export class User {
  constructor(id, clerkId, email, name, isPremium = false, createdAt = new Date()) {
    this.id = id;
    this.clerkId = clerkId;
    this.email = email;
    this.name = name;
    this.isPremium = isPremium;
    this.createdAt = createdAt;
  }
}

export function addUser(user) {
  users[user.id] = user;
  return user;
}

export function getUserById(id) {
  return users[id];
}

export function getUserByEmail(email) {
  return Object.values(users).find(u => u.email === email);
}

export function updateUser(id, updates) {
  if (users[id]) {
    users[id] = { ...users[id], ...updates };
    return users[id];
  }
  return null;
}
