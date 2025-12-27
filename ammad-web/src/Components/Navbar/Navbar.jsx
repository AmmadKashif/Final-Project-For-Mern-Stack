import React, { useEffect, useState } from 'react';
import './Navbar.css';
import logo from '../../assets/logo.png';
import menu_icon from '../../assets/menu-icon.png';
import { Link } from 'react-scroll';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const [Sticky, setSticky] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');
  const [isPremium, setIsPremium] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      window.scrollY > 500 ? setSticky(true) : setSticky(false);
    };
    
    // Check login status
    const userId = localStorage.getItem('userId');
    const name = localStorage.getItem('userName');
    const premium = localStorage.getItem('isPremium') === 'true';
    
    if (userId) {
      setIsLoggedIn(true);
      setUserName(name || 'User');
      setIsPremium(premium);
    }
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu when a nav link is clicked (on mobile)
  const handleNavClick = () => setMenuOpen(false);

  const handleLogout = () => {
    localStorage.removeItem('userId');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    localStorage.removeItem('isPremium');
    setIsLoggedIn(false);
    setUserName('');
    handleNavClick();
    navigate('/');
  };

  const handleNavigateTo = (path) => {
    handleNavClick();
    navigate(path);
  };

  return (
    <>
      {/* Overlay for mobile menu */}
      <div
        className={`nav-overlay${menuOpen ? ' active' : ''}`}
        onClick={() => setMenuOpen(false)}
      ></div>
      <nav className={`container${Sticky ? ' dark-nav' : ''}`}>
        <img src={logo} alt="" className='logo' />
        <ul className={menuOpen ? 'nav-active' : ''}>
          <li><Link to='home' smooth={true} offset={0} duration={500} onClick={handleNavClick}>Home</Link></li>
          <li><Link to='program' smooth={true} offset={-260} duration={500} onClick={handleNavClick}>Program</Link></li>
          <li><Link to='about' smooth={true} offset={-150} duration={500} onClick={handleNavClick}>About</Link></li>
          <li><Link to='campus' smooth={true} offset={-260} duration={500} onClick={handleNavClick}>Campus</Link></li>
          <li><Link to='testimonials' smooth={true} offset={-260} duration={500} onClick={handleNavClick}>Our Users</Link></li>
          <li><Link to='contact' smooth={true} offset={-260} duration={500} className='btn' onClick={handleNavClick}>Contact us</Link></li>
          
          {isLoggedIn && (
            <>
              <li>
                <button className='btn premium-btn' onClick={() => handleNavigateTo('/premium')}>
                  ✨ {isPremium ? 'Premium' : 'Get Premium'}
                </button>
              </li>
              <li>
                <button className='btn admin-btn' onClick={() => handleNavigateTo('/admin')}>
                  ⚙️ Admin
                </button>
              </li>
              <li className='user-menu'>
                <button className='btn user-btn'>{userName}</button>
                <div className='user-dropdown'>
                  <button onClick={handleLogout} className='logout-btn'>Logout</button>
                </div>
              </li>
            </>
          )}
          
          {!isLoggedIn && (
            <li>
              <button className='btn auth-btn' onClick={() => handleNavigateTo('/auth')}>
                🔐 Login/Signup
              </button>
            </li>
          )}
        </ul>
        <img
          src={menu_icon}
          alt=''
          className='menu-icon'
          onClick={() => setMenuOpen(!menuOpen)}
        />
      </nav>
    </>
  );
};

export default Navbar;