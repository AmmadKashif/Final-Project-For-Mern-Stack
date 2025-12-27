import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [memberships, setMemberships] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
  const adminSecret = localStorage.getItem('adminSecret');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const headers = { 'x-admin-secret': adminSecret };

      const [statsRes, usersRes, membershipsRes] = await Promise.all([
        axios.get(`${API_URL}/admin/dashboard`, { headers }),
        axios.get(`${API_URL}/admin/users`, { headers }),
        axios.get(`${API_URL}/admin/memberships`, { headers })
      ]);

      setStats(statsRes.data);
      setUsers(usersRes.data.users);
      setMemberships(membershipsRes.data.memberships);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
      alert('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleTogglePremium = async (userId) => {
    try {
      const headers = { 'x-admin-secret': adminSecret };
      await axios.put(`${API_URL}/admin/user/${userId}/toggle-premium`, {}, { headers });
      fetchDashboardData();
      alert('Premium status updated');
    } catch (error) {
      console.error('Failed to update premium status:', error);
      alert('Failed to update premium status');
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        const headers = { 'x-admin-secret': adminSecret };
        await axios.delete(`${API_URL}/admin/user/${userId}`, { headers });
        fetchDashboardData();
        alert('User deleted successfully');
      } catch (error) {
        console.error('Failed to delete user:', error);
        alert('Failed to delete user');
      }
    }
  };

  if (loading) {
    return <div className="admin-loading">Loading dashboard...</div>;
  }

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <button className="refresh-btn" onClick={fetchDashboardData}>
          Refresh
        </button>
      </div>

      {/* Statistics Cards */}
      {stats && (
        <div className="stats-container">
          <div className="stat-card">
            <h3>Total Users</h3>
            <p className="stat-number">{stats.totalUsers}</p>
          </div>
          <div className="stat-card">
            <h3>Premium Users</h3>
            <p className="stat-number">{stats.premiumUsers}</p>
          </div>
          <div className="stat-card">
            <h3>Free Users</h3>
            <p className="stat-number">{stats.freeUsers}</p>
          </div>
          <div className="stat-card">
            <h3>Total Revenue</h3>
            <p className="stat-number">${stats.totalRevenue}</p>
          </div>
          <div className="stat-card">
            <h3>Active Memberships</h3>
            <p className="stat-number">{stats.activeMemberships}</p>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="admin-tabs">
        <button
          className={`tab-button ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </button>
        <button
          className={`tab-button ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          Users
        </button>
        <button
          className={`tab-button ${activeTab === 'memberships' ? 'active' : ''}`}
          onClick={() => setActiveTab('memberships')}
        >
          Memberships
        </button>
      </div>

      {/* Tab Content */}
      <div className="tab-content">
        {activeTab === 'overview' && stats && (
          <div className="overview-tab">
            <h2>Dashboard Overview</h2>
            <div className="overview-grid">
              <div className="overview-item">
                <h4>User Growth</h4>
                <p>Total registered users: {stats.totalUsers}</p>
                <p>Premium conversion rate: {((stats.premiumUsers / stats.totalUsers) * 100).toFixed(2)}%</p>
              </div>
              <div className="overview-item">
                <h4>Revenue</h4>
                <p>Monthly Revenue: ${stats.totalRevenue}</p>
                <p>Active Subscriptions: {stats.activeMemberships}</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="users-tab">
            <h2>User Management</h2>
            <div className="users-table-container">
              <table className="users-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Premium</th>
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
                          className="btn-small btn-toggle"
                          onClick={() => handleTogglePremium(user.id)}
                        >
                          Toggle Premium
                        </button>
                        <button
                          className="btn-small btn-delete"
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
          <div className="memberships-tab">
            <h2>Membership Management</h2>
            <div className="memberships-table-container">
              <table className="memberships-table">
                <thead>
                  <tr>
                    <th>User ID</th>
                    <th>Plan</th>
                    <th>Status</th>
                    <th>Start Date</th>
                    <th>End Date</th>
                  </tr>
                </thead>
                <tbody>
                  {memberships.map((membership) => (
                    <tr key={membership.id}>
                      <td>{membership.userId}</td>
                      <td>{membership.plan}</td>
                      <td>
                        <span className={`badge ${membership.status === 'active' ? 'active' : 'inactive'}`}>
                          {membership.status}
                        </span>
                      </td>
                      <td>{new Date(membership.startDate).toLocaleDateString()}</td>
                      <td>{new Date(membership.endDate).toLocaleDateString()}</td>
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
