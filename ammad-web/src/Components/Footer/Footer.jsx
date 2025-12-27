import React from 'react';
import './Footer.css';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaHeart } from 'react-icons/fa';

const Footer = () => (
  <div className="footer">
    <div className="footer-social">
      <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebookF /></a>
      <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
      <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
      <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"><FaLinkedinIn /></a>
    </div>
    <div className="footer-desc">
      <h2>SplashyFolks Gaming</h2>
      <p>
        Splashy's is your trusted partner for modern web solutions.
        We deliver quality, creativity, and innovation for your business.
      </p>
    </div>
    <ul className="footer-links">
      <li><a href="#home">Home</a></li>
      <li><a href="#about">About</a></li>
      <li><a href="#program">Program</a></li>
      <li><a href="#course">Campus</a></li>
      <li><a href="#blog">Our Users</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
    <div className="footer-madeby">
      Made by Splashy Folks <FaHeart className="footer-heart" />
    </div>
  </div>
);

export default Footer;