import React from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaEnvelope, FaPhone, FaLinkedin, FaGithub, FaTwitter, FaFacebook } from 'react-icons/fa';
import ContactForm from '../components/ContactForm';
import '../styles/Contact.css';

const Contact = () => {
  return (
    <div className="devepoch-contact-page">
      {/* Hero Section */}
      <section className="devepoch-contact-hero">
        <div className="devepoch-container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="devepoch-contact-hero-content"
          >
            <h1 className="devepoch-contact-hero-title">Get In Touch</h1>
            <p className="devepoch-contact-hero-subtitle">
              Ready to start your next project? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="devepoch-section devepoch-contact-content">
        <div className="devepoch-container">
          <div className="devepoch-contact-grid">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="devepoch-contact-info"
            >
              <h2 className="devepoch-contact-info-title">Contact Information</h2>
              <p className="devepoch-contact-info-subtitle">
                We're here to help and answer any question you might have. We look forward to hearing from you.
              </p>

              <div className="devepoch-contact-details">
                <div className="devepoch-contact-detail">
                  <div className="devepoch-contact-detail-icon">
                    <FaMapMarkerAlt />
                  </div>
                  <div className="devepoch-contact-detail-content">
                    <h3>Location</h3>
                    <p>Sukkur, Sindh, Pakistan</p>
                  </div>
                </div>

                <div className="devepoch-contact-detail">
                  <div className="devepoch-contact-detail-icon">
                    <FaEnvelope />
                  </div>
                  <div className="devepoch-contact-detail-content">
                    <h3>Email</h3>
                    <p>info@devepoch.com</p>
                  </div>
                </div>

                <div className="devepoch-contact-detail">
                  <div className="devepoch-contact-detail-icon">
                    <FaPhone />
                  </div>
                  <div className="devepoch-contact-detail-content">
                    <h3>Phone</h3>
                    <p>+92 XXX XXXXXXX</p>
                  </div>
                </div>
              </div>

              <div className="devepoch-contact-social">
                <h3 className="devepoch-contact-social-title">Follow Us</h3>
                <div className="devepoch-contact-social-links">
                  <a href="#" className="devepoch-contact-social-link" aria-label="LinkedIn">
                    <FaLinkedin />
                  </a>
                  <a href="#" className="devepoch-contact-social-link" aria-label="GitHub">
                    <FaGithub />
                  </a>
                  <a href="#" className="devepoch-contact-social-link" aria-label="Twitter">
                    <FaTwitter />
                  </a>
                  <a href="#" className="devepoch-contact-social-link" aria-label="Facebook">
                    <FaFacebook />
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="devepoch-contact-form-container"
            >
              <ContactForm />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
