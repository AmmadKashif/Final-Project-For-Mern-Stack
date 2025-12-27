import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');
  const [isPremium, setIsPremium] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    // Check if user is logged in
    const userId = localStorage.getItem('userId');
    const name = localStorage.getItem('userName');
    const premium = localStorage.getItem('isPremium') === 'true';

    if (userId) {
      setIsLoggedIn(true);
      setUserName(name || 'User');
      setIsPremium(premium);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('userId');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    localStorage.removeItem('isPremium');
    setIsLoggedIn(false);
    setUserName('');
    window.location.href = '/';
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <a href="/">
            <span className="logo-icon">📚</span>
            <span className="logo-text">Ammad Web</span>
          </a>
        </div>

        <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
          <i className="fas fa-bars"></i>
        </div>

        <ul className={`nav-menu ${menuOpen ? 'active' : ''}`}>
          <li className="nav-item">
            <a href="/" className="nav-links">
              Home
            </a>
          </li>
          <li className="nav-item">
            <a href="/programs" className="nav-links">
              Programs
            </a>
          </li>
          <li className="nav-item">
            <a href="/about" className="nav-links">
              About
            </a>
          </li>
          <li className="nav-item">
            <a href="/contact" className="nav-links">
              Contact
            </a>
          </li>

          {isLoggedIn && (
            <li className="nav-item">
              <a href="/premium" className="nav-links premium-link">
                <span className="premium-badge">✨</span> 
                {isPremium ? 'Premium' : 'Get Premium'}
              </a>
            </li>
          )}

          {isLoggedIn && localStorage.getItem('isAdmin') === 'true' && (
            <li className="nav-item">
              <a href="/admin" className="nav-links admin-link">
                <span className="admin-badge">⚙️</span> Admin Dashboard
              </a>
            </li>
          )}

          <li className="nav-item">
            {isLoggedIn ? (
              <div className="user-menu">
                <button className="user-btn">
                  <span className="user-icon">👤</span> {userName}
                </button>
                <div className="dropdown-menu">
                  <a href="/profile" className="dropdown-item">
                    My Profile
                  </a>
                  {isPremium && (
                    <a href="/membership" className="dropdown-item">
                      My Membership
                    </a>
                  )}
                  <a href="/settings" className="dropdown-item">
                    Settings
                  </a>
                  <a href="/admin" className="dropdown-item admin-link">
                    Admin Dashboard
                  </a>
                  <button onClick={handleLogout} className="dropdown-item logout">
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <a href="/auth" className="nav-links login-link">
                <span className="login-icon">🔐</span> Login/Signup
              </a>
            )}
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
