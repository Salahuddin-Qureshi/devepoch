import React, { useState } from 'react';
import { motion } from 'framer-motion';
import '../styles/ContactForm.css';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    // Simulate form submission
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      alert('Message sent successfully!');
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (error) {
      alert('Error sending message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      onSubmit={handleSubmit}
      className="devepoch-contact-form"
    >
      <h3 className="devepoch-contact-form-title">Send us a Message</h3>
      
      <div className="devepoch-contact-form-group">
        <label htmlFor="name" className="devepoch-contact-form-label">
          Name *
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className={`devepoch-contact-form-input ${errors.name ? 'devepoch-contact-form-input-error' : ''}`}
          placeholder="Your full name"
        />
        {errors.name && (
          <span className="devepoch-contact-form-error">{errors.name}</span>
        )}
      </div>

      <div className="devepoch-contact-form-group">
        <label htmlFor="email" className="devepoch-contact-form-label">
          Email *
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className={`devepoch-contact-form-input ${errors.email ? 'devepoch-contact-form-input-error' : ''}`}
          placeholder="your.email@example.com"
        />
        {errors.email && (
          <span className="devepoch-contact-form-error">{errors.email}</span>
        )}
      </div>

      <div className="devepoch-contact-form-group">
        <label htmlFor="phone" className="devepoch-contact-form-label">
          Phone (Optional)
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className="devepoch-contact-form-input"
          placeholder="+92 XXX XXXXXXX"
        />
      </div>

      <div className="devepoch-contact-form-group">
        <label htmlFor="message" className="devepoch-contact-form-label">
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={6}
          className={`devepoch-contact-form-textarea ${errors.message ? 'devepoch-contact-form-input-error' : ''}`}
          placeholder="Tell us about your project or inquiry..."
        />
        {errors.message && (
          <span className="devepoch-contact-form-error">{errors.message}</span>
        )}
      </div>

      <motion.button
        type="submit"
        disabled={isSubmitting}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="devepoch-contact-form-submit"
      >
        {isSubmitting ? 'Sending...' : 'Send Message'}
      </motion.button>
    </motion.form>
  );
};

export default ContactForm;
