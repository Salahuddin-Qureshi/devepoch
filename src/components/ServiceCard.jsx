import React from 'react';
import { motion } from 'framer-motion';
import { FaGlobe, FaMobileAlt, FaRobot, FaCogs } from 'react-icons/fa';
import '../styles/ServiceCard.css';

const ServiceCard = ({ service, index }) => {
  const getIcon = (iconName) => {
    switch (iconName) {
      case 'FaGlobe':
        return <FaGlobe />;
      case 'FaMobileAlt':
        return <FaMobileAlt />;
      case 'FaRobot':
        return <FaRobot />;
      case 'FaCogs':
        return <FaCogs />;
      default:
        return <FaGlobe />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="devepoch-service-card"
    >
      <div className="devepoch-service-card-icon">
        {getIcon(service.icon)}
      </div>
      
      <h3 className="devepoch-service-card-title">
        {service.title}
      </h3>
      
      <p className="devepoch-service-card-description">
        {service.description}
      </p>
      
      <div className="devepoch-service-card-features">
        {service.features.map((feature, idx) => (
          <div key={idx} className="devepoch-service-card-feature">
            <span className="devepoch-service-card-feature-dot"></span>
            <span>{feature}</span>
          </div>
        ))}
      </div>
      
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="devepoch-service-card-btn"
      >
        Learn More
      </motion.button>
    </motion.div>
  );
};

export default ServiceCard;
