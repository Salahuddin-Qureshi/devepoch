import React from 'react';
import { motion } from 'framer-motion';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';
import '../styles/Testimonial.css';

const Testimonial = ({ testimonial, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="devepoch-testimonial"
    >
      <div className="devepoch-testimonial-content">
        <div className="devepoch-testimonial-quote-icon">
          <FaQuoteLeft />
        </div>
        
        <blockquote className="devepoch-testimonial-text">
          {testimonial.text}
        </blockquote>
        
        <div className="devepoch-testimonial-rating">
          {[...Array(5)].map((_, i) => (
            <FaStar 
              key={i} 
              className={`devepoch-testimonial-star ${
                i < testimonial.rating ? 'devepoch-testimonial-star-filled' : ''
              }`} 
            />
          ))}
        </div>
      </div>
      
      <div className="devepoch-testimonial-author">
        <div className="devepoch-testimonial-avatar">
          <img 
            src={testimonial.avatar} 
            alt={testimonial.name}
            className="devepoch-testimonial-avatar-img"
          />
        </div>
        
        <div className="devepoch-testimonial-author-info">
          <h4 className="devepoch-testimonial-author-name">
            {testimonial.name}
          </h4>
          <p className="devepoch-testimonial-author-title">
            {testimonial.title}
          </p>
          <p className="devepoch-testimonial-author-company">
            {testimonial.company}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default Testimonial;
