import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './PremiumMembership.css';

const PremiumMembership = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState(null);

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/payment/pricing`);
      setPlans(response.data);
    } catch (error) {
      console.error('Failed to fetch pricing plans:', error);
    } finally {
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
  };

  const handleSubscribe = async () => {
    if (!selectedPlan) return;

    const userId = localStorage.getItem('userId');
    if (!userId) {
      alert('Please login first');
      return;
    }

    try {
      const response = await axios.post(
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

      alert(`Successfully subscribed to ${selectedPlan.name} plan!`);
      setSelectedPlan(null);
      // You can redirect to a success page here
    } catch (error) {
      console.error('Subscription failed:', error);
      alert('Failed to create subscription');
    }
  };

  if (loading) {
    return <div className="premium-loading">Loading pricing plans...</div>;
  }

  return (
    <div className="premium-membership">
      <div className="premium-header">
        <h1>Upgrade to Premium</h1>
        <p>Choose the perfect plan for your learning journey</p>
      </div>

      <div className="pricing-container">
        {plans.map((plan) => (
          <div key={plan.id} className="pricing-card">
            <div className="plan-header">
              <h2>{plan.name}</h2>
              <div className="price">
                <span className="currency">$</span>
                <span className="amount">{plan.price}</span>
                <span className="period">/month</span>
              </div>
            </div>

            <div className="plan-features">
              <h3>Features</h3>
              <ul>
                {plan.features.map((feature, index) => (
                  <li key={index}>
                    <span className="check-icon">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <button
              className={`select-btn ${selectedPlan?.id === plan.id ? 'selected' : ''}`}
              onClick={() => handleSelectPlan(plan)}
            >
              {selectedPlan?.id === plan.id ? 'Selected' : 'Select Plan'}
            </button>
          </div>
        ))}
      </div>

      {selectedPlan && (
        <div className="subscription-modal">
          <div className="modal-content">
            <h2>Confirm Subscription</h2>
            <p>You are about to subscribe to the <strong>{selectedPlan.name}</strong> plan at <strong>${selectedPlan.price}/month</strong></p>

            <div className="modal-features">
              <h3>You will get access to:</h3>
              <ul>
                {selectedPlan.features.map((feature, index) => (
                  <li key={index}>✓ {feature}</li>
                ))}
              </ul>
            </div>

            <div className="modal-actions">
              <button className="btn-cancel" onClick={() => setSelectedPlan(null)}>
                Cancel
              </button>
              <button className="btn-subscribe" onClick={handleSubscribe}>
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
