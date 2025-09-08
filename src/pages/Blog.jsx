import React from 'react';
import { motion } from 'framer-motion';
import { FaCalendarAlt, FaUser, FaArrowRight } from 'react-icons/fa';
import '../styles/Blog.css';

const Blog = () => {
  const blogPosts = [
    {
      title: "How AI Is Transforming Small Businesses",
      excerpt: "Discover how artificial intelligence is revolutionizing the way small businesses operate and compete in today's market.",
      date: "December 15, 2024",
      author: "DEVEPOCH Team",
      category: "AI & Technology",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=500&h=300&fit=crop"
    },
    {
      title: "Why Every Business Needs Automation in 2025",
      excerpt: "Learn about the essential automation tools and strategies that can streamline your business operations and boost productivity.",
      date: "December 10, 2024",
      author: "DEVEPOCH Team",
      category: "Automation",
      readTime: "7 min read",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=500&h=300&fit=crop"
    },
    {
      title: "Top 5 Trends in Mobile App Development",
      excerpt: "Explore the latest trends shaping the future of mobile app development and how they can benefit your business.",
      date: "December 5, 2024",
      author: "DEVEPOCH Team",
      category: "Mobile Development",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500&h=300&fit=crop"
    }
  ];

  return (
    <div className="devepoch-blog-page">
      {/* Hero Section */}
      <section className="devepoch-blog-hero">
        <div className="devepoch-container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="devepoch-blog-hero-content"
          >
            <h1 className="devepoch-blog-hero-title">Our Blog</h1>
            <p className="devepoch-blog-hero-subtitle">
              Stay updated with the latest trends, insights, and tips in technology and software development.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog Content */}
      <section className="devepoch-section devepoch-blog-content">
        <div className="devepoch-container">
          <div className="devepoch-blog-grid">
            {blogPosts.map((post, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="devepoch-blog-card"
              >
                <div className="devepoch-blog-card-image">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="devepoch-blog-card-img"
                  />
                  <div className="devepoch-blog-card-category">
                    {post.category}
                  </div>
                </div>
                
                <div className="devepoch-blog-card-content">
                  <div className="devepoch-blog-card-meta">
                    <div className="devepoch-blog-card-meta-item">
                      <FaCalendarAlt className="devepoch-blog-meta-icon" />
                      <span>{post.date}</span>
                    </div>
                    <div className="devepoch-blog-card-meta-item">
                      <FaUser className="devepoch-blog-meta-icon" />
                      <span>{post.author}</span>
                    </div>
                    <div className="devepoch-blog-card-meta-item">
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                  
                  <h2 className="devepoch-blog-card-title">
                    {post.title}
                  </h2>
                  
                  <p className="devepoch-blog-card-excerpt">
                    {post.excerpt}
                  </p>
                  
                  <button className="devepoch-blog-card-read-more">
                    Read More
                    <FaArrowRight className="devepoch-blog-read-more-icon" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
