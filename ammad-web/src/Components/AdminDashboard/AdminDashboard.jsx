import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [memberships, setMemberships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [adminSecret, setAdminSecret] = useState('');
  const [authenticated, setAuthenticated] = useState(false);

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    const savedSecret = localStorage.getItem('adminSecret');
    if (savedSecret) {
      setAdminSecret(savedSecret);
      setAuthenticated(true);
      fetchDashboardData(savedSecret);
    } else {
      setLoading(false);
    }
  }, []);

  const fetchDashboardData = async (secret) => {
    try {
      const headers = { 'x-admin-secret': secret };
      const [statsRes, usersRes, membershipsRes] = await Promise.all([
        axios.get(`${API_URL}/admin/dashboard`, { headers }),
        axios.get(`${API_URL}/admin/users`, { headers }),
        axios.get(`${API_URL}/admin/memberships`, { headers })
      ]);

      setStats(statsRes.data);
      setUsers(usersRes.data.users || []);
      setMemberships(membershipsRes.data.memberships || []);
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch admin data:', error);
      setLoading(false);
    }
  };

  const handleAdminLogin = (e) => {
    e.preventDefault();
    const secret = prompt('Enter admin secret:');
    if (secret) {
      localStorage.setItem('adminSecret', secret);
      setAdminSecret(secret);
      setAuthenticated(true);
      setLoading(true);
      fetchDashboardData(secret);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminSecret');
    setAdminSecret('');
    setAuthenticated(false);
    setStats(null);
    setUsers([]);
    setMemberships([]);
  };

  const handleTogglePremium = async (userId) => {
    try {
      const headers = { 'x-admin-secret': adminSecret };
      await axios.put(`${API_URL}/admin/user/${userId}/toggle-premium`, {}, { headers });
      fetchDashboardData(adminSecret);
    } catch (error) {
      console.error('Error toggling premium:', error);
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Are you sure?')) {
      try {
        const headers = { 'x-admin-secret': adminSecret };
        await axios.delete(`${API_URL}/admin/user/${userId}`, { headers });
        fetchDashboardData(adminSecret);
      } catch (error) {
        console.error('Error deleting user:', error);
      }
    }
  };

  if (!authenticated) {
    return (
      <div className="admin-page">
        <div className="admin-login">
          <div className="login-card">
            <h1>Admin Access Required</h1>
            <p>Enter your admin credentials to access the dashboard</p>
            <button className="login-btn" onClick={handleAdminLogin}>
              Enter Admin Secret
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="admin-page">
        <div className="loading-container">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>

      {stats && (
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Users</h3>
            <p className="stat-value">{stats.totalUsers}</p>
          </div>
          <div className="stat-card">
            <h3>Premium Users</h3>
            <p className="stat-value">{stats.premiumUsers}</p>
          </div>
          <div className="stat-card">
            <h3>Free Users</h3>
            <p className="stat-value">{stats.freeUsers}</p>
          </div>
          <div className="stat-card">
            <h3>Total Revenue</h3>
            <p className="stat-value">${stats.totalRevenue}</p>
          </div>
          <div className="stat-card">
            <h3>Active Subscriptions</h3>
            <p className="stat-value">{stats.activeMemberships}</p>
          </div>
        </div>
      )}

      <div className="admin-tabs">
        <button 
          className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </button>
        <button 
          className={`tab-btn ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          Users
        </button>
        <button 
          className={`tab-btn ${activeTab === 'memberships' ? 'active' : ''}`}
          onClick={() => setActiveTab('memberships')}
        >
          Memberships
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'overview' && stats && (
          <div className="overview-content">
            <h2>Dashboard Overview</h2>
            <div className="overview-stats">
              <div className="overview-item">
                <h4>User Metrics</h4>
                <p>Total Users: <strong>{stats.totalUsers}</strong></p>
                <p>Premium Conversion: <strong>{((stats.premiumUsers / stats.totalUsers) * 100).toFixed(2)}%</strong></p>
                <p>Free Users: <strong>{stats.freeUsers}</strong></p>
              </div>
              <div className="overview-item">
                <h4>Revenue</h4>
                <p>Monthly Revenue: <strong>${stats.totalRevenue}</strong></p>
                <p>Active Subscriptions: <strong>{stats.activeMemberships}</strong></p>
                <p>Avg. Revenue Per User: <strong>${(stats.totalRevenue / stats.premiumUsers || 0).toFixed(2)}</strong></p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="users-content">
            <h2>User Management</h2>
            <div className="table-container">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Status</th>
                    <th>Joined</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>
                        <span className={`badge ${user.isPremium ? 'premium' : 'free'}`}>
                          {user.isPremium ? 'Premium' : 'Free'}
                        </span>
                      </td>
                      <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                      <td className="actions">
                        <button 
                          className="action-btn toggle"
                          onClick={() => handleTogglePremium(user.id)}
                        >
                          Toggle
                        </button>
                        <button 
                          className="action-btn delete"
                          onClick={() => handleDeleteUser(user.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'memberships' && (
          <div className="memberships-content">
            <h2>Membership Management</h2>
            <div className="table-container">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Plan</th>
                    <th>Status</th>
                    <th>Start Date</th>
                    <th>End Date</th>
                  </tr>
                </thead>
                <tbody>
                  {memberships.map((member) => (
                    <tr key={member.id}>
                      <td>{member.userId}</td>
                      <td>{member.plan}</td>
                      <td>
                        <span className={`badge ${member.status === 'active' ? 'active' : 'inactive'}`}>
                          {member.status}
                        </span>
                      </td>
                      <td>{new Date(member.startDate).toLocaleDateString()}</td>
                      <td>{new Date(member.endDate).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
