import React from 'react';
import { Link } from 'react-router-dom';
import { FaLinkedin, FaGithub, FaTwitter, FaFacebook } from 'react-icons/fa';
import '../styles/Footer.css';

const Footer = () => {
  return (
    <footer className="devepoch-footer">
      <div className="devepoch-footer-container">
        <div className="devepoch-footer-content">
          <div className="devepoch-footer-section">
            <h3 className="devepoch-footer-logo">DEVEPOCH</h3>
            <p className="devepoch-footer-description">
              Crafting the future of technology with scalable, elegant software solutions.
            </p>
            <div className="devepoch-footer-social">
              <a href="#" className="devepoch-footer-social-link" aria-label="LinkedIn">
                <FaLinkedin />
              </a>
              <a href="#" className="devepoch-footer-social-link" aria-label="GitHub">
                <FaGithub />
              </a>
              <a href="#" className="devepoch-footer-social-link" aria-label="Twitter">
                <FaTwitter />
              </a>
              <a href="#" className="devepoch-footer-social-link" aria-label="Facebook">
                <FaFacebook />
              </a>
            </div>
          </div>

          <div className="devepoch-footer-section">
            <h4 className="devepoch-footer-title">Quick Links</h4>
            <ul className="devepoch-footer-links">
              <li><Link to="/" className="devepoch-footer-link">Home</Link></li>
              <li><Link to="/about" className="devepoch-footer-link">About</Link></li>
              <li><Link to="/services" className="devepoch-footer-link">Services</Link></li>
              <li><Link to="/portfolio" className="devepoch-footer-link">Portfolio</Link></li>
            </ul>
          </div>

          <div className="devepoch-footer-section">
            <h4 className="devepoch-footer-title">Services</h4>
            <ul className="devepoch-footer-links">
              <li><Link to="/services" className="devepoch-footer-link">Web Development</Link></li>
              <li><Link to="/services" className="devepoch-footer-link">Mobile Apps</Link></li>
              <li><Link to="/services" className="devepoch-footer-link">AI & ML</Link></li>
              <li><Link to="/services" className="devepoch-footer-link">Automation</Link></li>
            </ul>
          </div>

          <div className="devepoch-footer-section">
            <h4 className="devepoch-footer-title">Contact Info</h4>
            <div className="devepoch-footer-contact">
              <p className="devepoch-footer-contact-item">
                <strong>Location:</strong> Sukkur, Sindh, Pakistan
              </p>
              <p className="devepoch-footer-contact-item">
                <strong>Email:</strong> info@devepoch.com
              </p>
              <p className="devepoch-footer-contact-item">
                <strong>Phone:</strong> +92 XXX XXXXXXX
              </p>
            </div>
          </div>
        </div>

        <div className="devepoch-footer-bottom">
          <p className="devepoch-footer-copyright">
            © 2024 DEVEPOCH. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
