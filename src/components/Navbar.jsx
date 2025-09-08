import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`devepoch-navbar ${isScrolled ? 'devepoch-navbar-scrolled' : ''}`}>
      <div className="devepoch-navbar-container">
        <Link to="/" className="devepoch-navbar-logo" onClick={closeMobileMenu}>
          DEVEPOCH
        </Link>
        
        <div className={`devepoch-navbar-menu ${isMobileMenuOpen ? 'devepoch-navbar-menu-active' : ''}`}>
          <Link 
            to="/" 
            className={`devepoch-navbar-link ${location.pathname === '/' ? 'devepoch-navbar-link-active' : ''}`}
            onClick={closeMobileMenu}
          >
            Home
          </Link>
          <Link 
            to="/about" 
            className={`devepoch-navbar-link ${location.pathname === '/about' ? 'devepoch-navbar-link-active' : ''}`}
            onClick={closeMobileMenu}
          >
            About
          </Link>
          <Link 
            to="/services" 
            className={`devepoch-navbar-link ${location.pathname === '/services' ? 'devepoch-navbar-link-active' : ''}`}
            onClick={closeMobileMenu}
          >
            Services
          </Link>
          <Link 
            to="/portfolio" 
            className={`devepoch-navbar-link ${location.pathname === '/portfolio' ? 'devepoch-navbar-link-active' : ''}`}
            onClick={closeMobileMenu}
          >
            Portfolio
          </Link>
          <Link 
            to="/blog" 
            className={`devepoch-navbar-link ${location.pathname === '/blog' ? 'devepoch-navbar-link-active' : ''}`}
            onClick={closeMobileMenu}
          >
            Blog
          </Link>
          <Link 
            to="/careers" 
            className={`devepoch-navbar-link ${location.pathname === '/careers' ? 'devepoch-navbar-link-active' : ''}`}
            onClick={closeMobileMenu}
          >
            Careers
          </Link>
          <Link 
            to="/contact" 
            className={`devepoch-navbar-link ${location.pathname === '/contact' ? 'devepoch-navbar-link-active' : ''}`}
            onClick={closeMobileMenu}
          >
            Contact
          </Link>
        </div>

        <div className="devepoch-navbar-toggle" onClick={toggleMobileMenu}>
          <span className="devepoch-navbar-toggle-line"></span>
          <span className="devepoch-navbar-toggle-line"></span>
          <span className="devepoch-navbar-toggle-line"></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
