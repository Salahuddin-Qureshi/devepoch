import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import HeroParallax from '../components/HeroParallax';
import ServiceCard from '../components/ServiceCard';
import PortfolioCard from '../components/PortfolioCard';
import Testimonial from '../components/Testimonial';
import '../styles/Home.css';

const Home = () => {
  const services = [
    {
      title: "Web Development",
      description: "Responsive, scalable, and secure websites.",
      icon: "FaGlobe",
      features: ["React & Node.js", "PHP/Laravel", "Responsive Design", "SEO Optimized"]
    },
    {
      title: "Mobile App Development",
      description: "High-performance iOS & Android apps.",
      icon: "FaMobileAlt",
      features: ["Flutter & React Native", "Swift & Kotlin", "Cross-platform", "App Store Ready"]
    },
    {
      title: "AI & Machine Learning",
      description: "Intelligent models for predictions & automation.",
      icon: "FaRobot",
      features: ["TensorFlow & PyTorch", "OpenAI APIs", "Predictive Analytics", "Custom Models"]
    },
    {
      title: "Automation & Integrations",
      description: "Connect systems, reduce manual work.",
      icon: "FaCogs",
      features: ["Business Process Automation", "API Integrations", "Chatbots", "Workflow Optimization"]
    }
  ];

  const portfolioProjects = [
    {
      title: "Smart Recipe Generator",
      category: "AI",
      description: "Generate recipes from food images using advanced AI models.",
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=300&fit=crop",
      technologies: ["Python", "TensorFlow", "React", "Node.js"]
    },
    {
      title: "E-Commerce Platform",
      category: "Web",
      description: "Responsive storefront with secure payments and inventory management.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&h=300&fit=crop",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"]
    },
    {
      title: "Mobile Attendance App",
      category: "Mobile",
      description: "Cross-platform attendance tracking with real-time sync.",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500&h=300&fit=crop",
      technologies: ["Flutter", "Firebase", "Dart", "Google Maps"]
    },
    {
      title: "Business Dashboard",
      category: "Web",
      description: "Analytics dashboard with real-time data visualization.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop",
      technologies: ["React", "D3.js", "Python", "PostgreSQL"]
    },
    {
      title: "AI Chatbot",
      category: "AI",
      description: "Intelligent customer support chatbot with natural language processing.",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=500&h=300&fit=crop",
      technologies: ["OpenAI API", "Python", "FastAPI", "React"]
    },
    {
      title: "Fitness Tracker",
      category: "Mobile",
      description: "Health and fitness tracking app with social features.",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=300&fit=crop",
      technologies: ["React Native", "Firebase", "HealthKit", "Charts.js"]
    }
  ];

  const testimonials = [
    {
      text: "DEVEPOCH transformed our idea into a polished mobile app. Professional and reliable.",
      name: "Sarah Johnson",
      title: "CEO",
      company: "TechStart Inc.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face"
    },
    {
      text: "Their AI solutions helped us automate 80% of our customer support. Incredible results!",
      name: "Michael Chen",
      title: "CTO",
      company: "InnovateCorp",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
    },
    {
      text: "The web platform they built is fast, secure, and exactly what we needed. Highly recommended!",
      name: "Emily Rodriguez",
      title: "Founder",
      company: "Digital Solutions",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
    }
  ];

  return (
    <div className="devepoch-home-page">
      {/* Hero Section */}
      <HeroParallax />

      {/* Services Section */}
      <section className="devepoch-section devepoch-services-section">
        <div className="devepoch-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="devepoch-section-header"
          >
            <h2 className="devepoch-section-title">Our Services</h2>
            <p className="devepoch-section-subtitle">
              We provide comprehensive IT solutions to help your business thrive in the digital age.
            </p>
          </motion.div>

          <div className="devepoch-services-grid">
            {services.map((service, index) => (
              <ServiceCard key={index} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="devepoch-section devepoch-portfolio-section">
        <div className="devepoch-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="devepoch-section-header"
          >
            <h2 className="devepoch-section-title">Portfolio Highlights</h2>
            <p className="devepoch-section-subtitle">
              Explore some of our recent projects and see how we bring ideas to life.
            </p>
          </motion.div>

          <div className="devepoch-portfolio-grid">
            {portfolioProjects.map((project, index) => (
              <PortfolioCard key={index} project={project} index={index} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="devepoch-portfolio-cta"
          >
            <Link to="/portfolio" className="devepoch-btn devepoch-btn-primary">
              View All Projects
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="devepoch-section devepoch-testimonials-section">
        <div className="devepoch-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="devepoch-section-header"
          >
            <h2 className="devepoch-section-title">What Our Clients Say</h2>
            <p className="devepoch-section-subtitle">
              Don't just take our word for it. Here's what our satisfied clients have to say.
            </p>
          </motion.div>

          <div className="devepoch-testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <Testimonial key={index} testimonial={testimonial} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="devepoch-section devepoch-cta-section">
        <div className="devepoch-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="devepoch-cta-content"
          >
            <h2 className="devepoch-cta-title">Ready to build your next project?</h2>
            <p className="devepoch-cta-subtitle">
              Let's work together to turn your ideas into reality. Get in touch with us today.
            </p>
            <Link to="/contact" className="devepoch-btn devepoch-btn-accent devepoch-cta-btn">
              Let's Work Together
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
