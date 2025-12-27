// Payment/Membership model
export const memberships = {};

export class Membership {
  constructor(id, userId, plan, status, stripeSubscriptionId, startDate, endDate) {
    this.id = id;
    this.userId = userId;
    this.plan = plan; // 'basic', 'premium', 'enterprise'
    this.status = status; // 'active', 'cancelled', 'pending'
    this.stripeSubscriptionId = stripeSubscriptionId;
    this.startDate = startDate;
    this.endDate = endDate;
  }
}

export function addMembership(membership) {
  memberships[membership.id] = membership;
  return membership;
}

export function getMembershipByUserId(userId) {
  return Object.values(memberships).find(m => m.userId === userId);
}

export function updateMembership(id, updates) {
  if (memberships[id]) {
    memberships[id] = { ...memberships[id], ...updates };
    return memberships[id];
  }
  return null;
}

export function getAllMemberships() {
  return Object.values(memberships);
}
