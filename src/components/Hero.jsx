import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="hero">
      <video 
        autoPlay 
        loop 
        muted 
        playsInline 
        className="hero-video"
      >
        <source src="/herosection/Scenes_transitioning_with_202604051458.mp4" type="video/mp4" />
      </video>
      <div className="hero-overlay"></div>
      <div className="hero-mist"></div>
      <div className="hero-content">
        <motion.p 
          className="hero-eyebrow"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Curated Luxury Stays Worldwide
        </motion.p>
        <motion.h1 
          className="hero-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Where Every Stay<br />Becomes <em>Unforgettable</em>
        </motion.h1>
        <motion.p 
          className="hero-subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          Handpicked resorts, retreats & private estates
        </motion.p>

        {/* Glassmorphism Search Bar */}
        <motion.div 
          className="search-glass"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="search-field">
            <label>Destination</label>
            <input type="text" placeholder="Where are you going?" />
          </div>
          <div className="search-field">
            <label>Check In</label>
            <input type="text" placeholder="Add date" />
          </div>
          <div className="search-field">
            <label>Guests</label>
            <select>
              <option>1 guest</option>
              <option>2 guests</option>
              <option>3 guests</option>
              <option>4+ guests</option>
            </select>
          </div>
          <button className="search-btn" aria-label="Search">
            <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><line x1="16.5" y1="16.5" x2="22" y2="22"/></svg>
          </button>
        </motion.div>
      </div>
      
      <motion.div 
        className="hero-scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
      >
        <span>Scroll</span>
        <div className="scroll-line"></div>
      </motion.div>
    </section>
  );
};

export default Hero;
