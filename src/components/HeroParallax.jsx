import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import '../styles/HeroParallax.css';

const HeroParallax = () => {
  return (
    <div className="devepoch-hero-parallax">
      {/* Background Layer */}
      <div className="devepoch-hero-bg-layer">
        <div className="devepoch-hero-bg-gradient"></div>
      </div>

      {/* Floating Elements */}
      <div className="devepoch-hero-floating-elements">
        <div className="devepoch-floating-circle devepoch-floating-circle-1"></div>
        <div className="devepoch-floating-circle devepoch-floating-circle-2"></div>
        <div className="devepoch-floating-circle devepoch-floating-circle-3"></div>
      </div>

      {/* Main Content */}
      <div className="devepoch-hero-content-layer">
        <div className="devepoch-hero-content">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="devepoch-hero-text"
          >
            <h1 className="devepoch-hero-title">
              Crafting the Future of Technology
              <span className="devepoch-hero-title-highlight"> — Web, Mobile, AI & Beyond.</span>
            </h1>
            
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="devepoch-hero-subtitle"
            >
              DEVEPOCH builds scalable, elegant software that helps businesses grow.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="devepoch-hero-buttons"
            >
              <Link to="/contact" className="devepoch-btn devepoch-btn-primary devepoch-hero-btn">
                Get Started
              </Link>
              <Link to="/portfolio" className="devepoch-btn devepoch-btn-secondary devepoch-hero-btn">
                View Work
              </Link>
            </motion.div>
          </motion.div>

          {/* Hero Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="devepoch-hero-visual"
          >
            <div className="devepoch-hero-visual-container">
              <div className="devepoch-hero-visual-element devepoch-visual-element-1">
                <div className="devepoch-visual-icon">🌐</div>
                <span>Web</span>
              </div>
              <div className="devepoch-hero-visual-element devepoch-visual-element-2">
                <div className="devepoch-visual-icon">📱</div>
                <span>Mobile</span>
              </div>
              <div className="devepoch-hero-visual-element devepoch-visual-element-3">
                <div className="devepoch-visual-icon">🤖</div>
                <span>AI</span>
              </div>
              <div className="devepoch-hero-visual-element devepoch-visual-element-4">
                <div className="devepoch-visual-icon">⚡</div>
                <span>Automation</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="devepoch-hero-bottom-gradient">
        <div className="devepoch-hero-bottom-fade"></div>
      </div>
    </div>
  );
};

export default HeroParallax;
