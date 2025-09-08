import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaGlobe, FaMobileAlt, FaRobot, FaCogs, FaCheckCircle } from 'react-icons/fa';
import '../styles/Services.css';

const Services = () => {
  const services = [
    {
      title: "Web Development",
      description: "We create responsive, scalable, and secure websites using modern technologies.",
      icon: <FaGlobe />,
      stack: ["React", "Node.js", "PHP/Laravel"],
      benefits: [
        "Responsive Design",
        "SEO Optimized",
        "Fast Loading",
        "Secure & Scalable",
        "Cross-browser Compatible",
        "Mobile-first Approach"
      ],
      features: [
        "Custom Web Applications",
        "E-commerce Solutions",
        "Content Management Systems",
        "API Development",
        "Database Design",
        "Performance Optimization"
      ]
    },
    {
      title: "Mobile App Development",
      description: "High-performance iOS & Android apps built with cutting-edge technologies.",
      icon: <FaMobileAlt />,
      stack: ["Flutter", "React Native", "Swift", "Kotlin"],
      benefits: [
        "Cross-platform Development",
        "Native Performance",
        "App Store Ready",
        "Offline Functionality",
        "Push Notifications",
        "Real-time Sync"
      ],
      features: [
        "iOS & Android Apps",
        "Hybrid Applications",
        "Progressive Web Apps",
        "App Store Optimization",
        "Backend Integration",
        "User Experience Design"
      ]
    },
    {
      title: "AI & Machine Learning",
      description: "Intelligent models for predictions, automation, and data-driven insights.",
      icon: <FaRobot />,
      stack: ["TensorFlow", "PyTorch", "OpenAI APIs"],
      benefits: [
        "Predictive Analytics",
        "Automated Decision Making",
        "Natural Language Processing",
        "Computer Vision",
        "Custom AI Models",
        "Real-time Processing"
      ],
      features: [
        "Machine Learning Models",
        "Deep Learning Solutions",
        "AI Chatbots",
        "Data Analysis",
        "Predictive Modeling",
        "Automation Systems"
      ]
    },
    {
      title: "Automation & Integrations",
      description: "Connect systems, reduce manual work, and streamline business processes.",
      icon: <FaCogs />,
      stack: ["Business Process Automation", "APIs", "Chatbots"],
      benefits: [
        "Reduced Manual Work",
        "Improved Efficiency",
        "System Integration",
        "Workflow Automation",
        "Cost Reduction",
        "Error Minimization"
      ],
      features: [
        "Business Process Automation",
        "API Integrations",
        "Workflow Management",
        "Chatbot Development",
        "System Migration",
        "Data Synchronization"
      ]
    }
  ];

  return (
    <div className="devepoch-services-page">
      {/* Hero Section */}
      <section className="devepoch-services-hero">
        <div className="devepoch-container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="devepoch-services-hero-content"
          >
            <h1 className="devepoch-services-hero-title">Our Services</h1>
            <p className="devepoch-services-hero-subtitle">
              We provide comprehensive IT solutions to help your business thrive in the digital age.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Content */}
      <section className="devepoch-section devepoch-services-content">
        <div className="devepoch-container">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="devepoch-service-detail"
            >
              <div className="devepoch-service-detail-content">
                <div className="devepoch-service-detail-header">
                  <div className="devepoch-service-detail-icon">
                    {service.icon}
                  </div>
                  <div className="devepoch-service-detail-info">
                    <h2 className="devepoch-service-detail-title">{service.title}</h2>
                    <p className="devepoch-service-detail-description">{service.description}</p>
                    <div className="devepoch-service-detail-stack">
                      <span className="devepoch-service-stack-label">Tech Stack:</span>
                      <div className="devepoch-service-stack-tags">
                        {service.stack.map((tech, idx) => (
                          <span key={idx} className="devepoch-service-stack-tag">{tech}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="devepoch-service-detail-features">
                  <div className="devepoch-service-benefits">
                    <h3 className="devepoch-service-features-title">Benefits</h3>
                    <ul className="devepoch-service-features-list">
                      {service.benefits.map((benefit, idx) => (
                        <li key={idx} className="devepoch-service-feature-item">
                          <FaCheckCircle className="devepoch-service-feature-icon" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="devepoch-service-features-list-container">
                    <h3 className="devepoch-service-features-title">What We Offer</h3>
                    <ul className="devepoch-service-features-list">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="devepoch-service-feature-item">
                          <FaCheckCircle className="devepoch-service-feature-icon" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="devepoch-service-detail-cta">
                  <Link to="/contact" className="devepoch-btn devepoch-btn-primary">
                    Get Quote
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Services;
