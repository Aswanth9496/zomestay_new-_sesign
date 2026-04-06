import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { label: 'Curated Properties', number: '4,800', suffix: '+' },
  { label: 'Countries', number: '92', suffix: '+' },
  { label: 'Guest Satisfaction', number: '98', suffix: '%' },
  { label: 'Stays Booked', number: '120', suffix: 'k' },
];

const StatsStrip = () => {
  return (
    <div className="stats-strip">
      <div className="stats-inner">
        {stats.map((stat, i) => (
          <motion.div 
            key={i} 
            className="stat-item"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
          >
            <div className="stat-number">{stat.number}<span>{stat.suffix}</span></div>
            <div className="stat-label">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default StatsStrip;
