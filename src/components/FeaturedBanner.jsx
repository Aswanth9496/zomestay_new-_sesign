import React from 'react';
import { motion } from 'framer-motion';

const FeaturedBanner = () => {
  return (
    <section className="featured-section">
      <div className="featured-inner">
        <motion.div 
          className="featured-banner"
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="featured-overlay"></div>
          <div className="featured-content">
            <span className="featured-tag">Editor's Pick · August 2025</span>
            <h2 className="featured-title">Six Senses Laamu —<br />The Ocean Awaits</h2>
            <p className="featured-desc">Nestled in one of the Maldives' last untouched atolls, this sanctuary redefines barefoot luxury with stilted villas, a world-class spa, and a coral reef just steps from your door.</p>
            <a href="#" className="btn-primary">
              Explore Property
              <svg viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12,5 19,12 12,19"/></svg>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedBanner;
