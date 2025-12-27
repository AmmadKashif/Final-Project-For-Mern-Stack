import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './PremiumMembership.css';

const PremiumMembership = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    try {
      const response = await axios.get(`${API_URL}/payment/pricing`);
      setPlans(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch plans:', error);
      setLoading(false);
    }
  };

  const handleSelectPlan = (plan) => {
    const userId = localStorage.getItem('userId');
    if (!userId) {
      alert('Please login first');
      return;
    }
    setSelectedPlan(plan);
    setShowModal(true);
  };

  const handleSubscribe = async () => {
    if (!selectedPlan) return;

    const userId = localStorage.getItem('userId');
    if (!userId) {
      alert('Please login first');
      return;
    }

    try {
      await axios.post(
        `${API_URL}/payment/create-subscription`,
        {
          userId,
          plan: selectedPlan.id,
          priceId: `price_${selectedPlan.id}`
        },
        {
          headers: { 'x-user-id': userId }
        }
      );

      localStorage.setItem('isPremium', 'true');
      alert(`Welcome to ${selectedPlan.name}! Your subscription is active.`);
      setShowModal(false);
      setSelectedPlan(null);
      window.location.href = '/';
    } catch (error) {
      console.error('Subscription failed:', error);
      alert('Failed to create subscription');
    }
  };

  if (loading) {
    return <div className="premium-loading">Loading pricing plans...</div>;
  }

  return (
    <div className="premium-page">
      <div className="premium-header">
        <h1>Premium Membership Plans</h1>
        <p>Choose the perfect plan to unlock exclusive features</p>
      </div>

      <div className="plans-grid">
        {plans.map((plan) => (
          <div key={plan.id} className={`plan-card ${selectedPlan?.id === plan.id ? 'active' : ''}`}>
            <div className="plan-title">
              <h2>{plan.name}</h2>
              <span className="plan-badge">{plan.id.toUpperCase()}</span>
            </div>

            <div className="plan-price">
              <span className="currency">$</span>
              <span className="amount">{plan.price}</span>
              <span className="period">/month</span>
            </div>

            <ul className="plan-features">
              {plan.features.map((feature, idx) => (
                <li key={idx}>
                  <span className="check">✓</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <button
              className="select-plan-btn"
              onClick={() => handleSelectPlan(plan)}
            >
              {selectedPlan?.id === plan.id ? 'Selected' : 'Select Plan'}
            </button>
          </div>
        ))}
      </div>

      {showModal && selectedPlan && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
            
            <h2>Confirm Your Subscription</h2>
            
            <div className="subscription-summary">
              <div className="summary-item">
                <span className="label">Plan:</span>
                <span className="value">{selectedPlan.name}</span>
              </div>
              <div className="summary-item">
                <span className="label">Price:</span>
                <span className="value">${selectedPlan.price}/month</span>
              </div>
              <div className="summary-item">
                <span className="label">Billing:</span>
                <span className="value">Monthly</span>
              </div>
            </div>

            <div className="included-features">
              <h3>You'll get access to:</h3>
              <ul>
                {selectedPlan.features.map((feature, idx) => (
                  <li key={idx}>✓ {feature}</li>
                ))}
              </ul>
            </div>

            <div className="terms">
              <label>
                <input type="checkbox" required />
                I agree to the subscription terms and conditions
              </label>
            </div>

            <div className="modal-actions">
              <button className="btn-cancel" onClick={() => setShowModal(false)}>
                Cancel
              </button>
              <button className="btn-confirm" onClick={handleSubscribe}>
                Confirm & Subscribe
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PremiumMembership;
