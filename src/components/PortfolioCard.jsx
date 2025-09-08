import React from 'react';
import { motion } from 'framer-motion';
import '../styles/PortfolioCard.css';

const PortfolioCard = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="devepoch-portfolio-card"
    >
      <div className="devepoch-portfolio-card-image">
        <img 
          src={project.image} 
          alt={project.title}
          className="devepoch-portfolio-card-img"
        />
        <div className="devepoch-portfolio-card-overlay">
          <div className="devepoch-portfolio-card-overlay-content">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="devepoch-portfolio-card-view-btn"
            >
              View Project
            </motion.button>
          </div>
        </div>
      </div>
      
      <div className="devepoch-portfolio-card-content">
        <div className="devepoch-portfolio-card-category">
          {project.category}
        </div>
        
        <h3 className="devepoch-portfolio-card-title">
          {project.title}
        </h3>
        
        <p className="devepoch-portfolio-card-description">
          {project.description}
        </p>
        
        <div className="devepoch-portfolio-card-tech">
          {project.technologies.map((tech, idx) => (
            <span key={idx} className="devepoch-portfolio-card-tech-tag">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default PortfolioCard;
