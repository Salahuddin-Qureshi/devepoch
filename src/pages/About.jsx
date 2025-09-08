import React from 'react';
import { motion } from 'framer-motion';
import { FaUsers, FaBullseye, FaEye, FaCheckCircle } from 'react-icons/fa';
import '../styles/About.css';

const About = () => {
  const whyChooseUs = [
    {
      icon: <FaUsers />,
      title: "Experienced Team",
      description: "Our team consists of skilled developers, designers, and innovators with years of experience in the industry."
    },
    {
      icon: <FaCheckCircle />,
      title: "Quality Focus",
      description: "We prioritize quality in every project, ensuring that our solutions meet the highest standards."
    },
    {
      icon: <FaBullseye />,
      title: "Cost-effective",
      description: "We provide competitive pricing without compromising on quality, delivering excellent value for your investment."
    },
    {
      icon: <FaEye />,
      title: "Transparent Process",
      description: "We maintain clear communication throughout the project lifecycle, keeping you informed at every step."
    }
  ];

  return (
    <div className="devepoch-about-page">
      {/* Hero Section */}
      <section className="devepoch-about-hero">
        <div className="devepoch-container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="devepoch-about-hero-content"
          >
            <h1 className="devepoch-about-hero-title">About DEVEPOCH</h1>
            <p className="devepoch-about-hero-subtitle">
              We are a team of developers, designers, and innovators dedicated to building the future of technology.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="devepoch-section devepoch-who-we-are">
        <div className="devepoch-container">
          <div className="devepoch-who-we-are-content">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="devepoch-who-we-are-text"
            >
              <h2 className="devepoch-section-title">Who We Are</h2>
              <p className="devepoch-who-we-are-description">
                DEVEPOCH is a team of developers, designers, and innovators. Founded by three friends, 
                we deliver quality IT services that solve real problems. Our passion for technology 
                and commitment to excellence drives us to create innovative solutions that help 
                businesses grow and succeed in the digital world.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="devepoch-who-we-are-image"
            >
              <div className="devepoch-about-image-placeholder">
                <div className="devepoch-about-image-content">
                  <FaUsers className="devepoch-about-image-icon" />
                  <span>Our Team</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="devepoch-section devepoch-mission-vision">
        <div className="devepoch-container">
          <div className="devepoch-mission-vision-grid">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="devepoch-mission-card"
            >
              <div className="devepoch-mission-icon">
                <FaBullseye />
              </div>
              <h3 className="devepoch-mission-title">Our Mission</h3>
              <p className="devepoch-mission-description">
                Empower businesses with smart, scalable, and affordable technology solutions 
                that drive growth and innovation.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="devepoch-vision-card"
            >
              <div className="devepoch-vision-icon">
                <FaEye />
              </div>
              <h3 className="devepoch-vision-title">Our Vision</h3>
              <p className="devepoch-vision-description">
                Be a global leader in web, mobile, and AI-driven solutions, recognized for 
                our innovation and commitment to client success.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="devepoch-section devepoch-why-choose-us">
        <div className="devepoch-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="devepoch-section-header"
          >
            <h2 className="devepoch-section-title">Why Choose Us</h2>
            <p className="devepoch-section-subtitle">
              We bring together expertise, innovation, and dedication to deliver exceptional results.
            </p>
          </motion.div>

          <div className="devepoch-why-choose-grid">
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="devepoch-why-choose-card"
              >
                <div className="devepoch-why-choose-icon">
                  {item.icon}
                </div>
                <h3 className="devepoch-why-choose-title">
                  {item.title}
                </h3>
                <p className="devepoch-why-choose-description">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
