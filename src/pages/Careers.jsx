import React from 'react';
import { motion } from 'framer-motion';
import { FaClock, FaGraduationCap, FaCode, FaEnvelope } from 'react-icons/fa';
import '../styles/Careers.css';

const Careers = () => {
  const perks = [
    {
      icon: <FaClock />,
      title: "Flexible Hours",
      description: "Work-life balance with flexible working hours and remote work options."
    },
    {
      icon: <FaGraduationCap />,
      title: "Learning Budget",
      description: "Annual budget for courses, conferences, and professional development."
    },
    {
      icon: <FaCode />,
      title: "Modern Stack",
      description: "Work with cutting-edge technologies and the latest development tools."
    }
  ];

  return (
    <div className="devepoch-careers-page">
      {/* Hero Section */}
      <section className="devepoch-careers-hero">
        <div className="devepoch-container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="devepoch-careers-hero-content"
          >
            <h1 className="devepoch-careers-hero-title">Join Our Team</h1>
            <p className="devepoch-careers-hero-subtitle">
              Join an ambitious team building the future of technology. We're looking for passionate developers, designers, and innovators.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Careers Content */}
      <section className="devepoch-section devepoch-careers-content">
        <div className="devepoch-container">
          <div className="devepoch-careers-grid">
            {/* Perks Section */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="devepoch-careers-perks"
            >
              <h2 className="devepoch-careers-section-title">Why Work With Us</h2>
              <p className="devepoch-careers-section-subtitle">
                We offer a supportive environment where you can grow your skills and advance your career.
              </p>
              
              <div className="devepoch-careers-perks-list">
                {perks.map((perk, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="devepoch-careers-perk"
                  >
                    <div className="devepoch-careers-perk-icon">
                      {perk.icon}
                    </div>
                    <div className="devepoch-careers-perk-content">
                      <h3 className="devepoch-careers-perk-title">{perk.title}</h3>
                      <p className="devepoch-careers-perk-description">{perk.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* No Open Roles Section */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="devepoch-careers-no-roles"
            >
              <div className="devepoch-careers-no-roles-content">
                <div className="devepoch-careers-no-roles-icon">
                  <FaEnvelope />
                </div>
                <h2 className="devepoch-careers-no-roles-title">No Open Roles Right Now</h2>
                <p className="devepoch-careers-no-roles-description">
                  We're not currently hiring, but we're always interested in connecting with talented individuals. 
                  Send us your resume and we'll keep you in mind for future opportunities.
                </p>
                
                <div className="devepoch-careers-contact-info">
                  <h3 className="devepoch-careers-contact-title">Send Your Resume To:</h3>
                  <a 
                    href="mailto:careers@devepoch.com" 
                    className="devepoch-careers-email"
                  >
                    careers@devepoch.com
                  </a>
                </div>

                <div className="devepoch-careers-cta">
                  <a 
                    href="mailto:careers@devepoch.com?subject=Resume Submission" 
                    className="devepoch-btn devepoch-btn-primary"
                  >
                    Send Resume
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Careers;
