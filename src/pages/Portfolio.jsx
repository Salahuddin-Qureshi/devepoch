import React, { useState } from 'react';
import { motion } from 'framer-motion';
import PortfolioCard from '../components/PortfolioCard';
import '../styles/Portfolio.css';

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const projects = [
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

  const filters = ['All', 'Web', 'Mobile', 'AI', 'Automation'];

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <div className="devepoch-portfolio-page">
      {/* Hero Section */}
      <section className="devepoch-portfolio-hero">
        <div className="devepoch-container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="devepoch-portfolio-hero-content"
          >
            <h1 className="devepoch-portfolio-hero-title">Our Portfolio</h1>
            <p className="devepoch-portfolio-hero-subtitle">
              Explore our recent projects and see how we bring ideas to life with innovative solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Portfolio Content */}
      <section className="devepoch-section devepoch-portfolio-content">
        <div className="devepoch-container">
          {/* Filter Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="devepoch-portfolio-filters"
          >
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`devepoch-portfolio-filter-btn ${
                  activeFilter === filter ? 'devepoch-portfolio-filter-btn-active' : ''
                }`}
              >
                {filter}
              </button>
            ))}
          </motion.div>

          {/* Portfolio Grid */}
          <div className="devepoch-portfolio-grid">
            {filteredProjects.map((project, index) => (
              <PortfolioCard key={index} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
