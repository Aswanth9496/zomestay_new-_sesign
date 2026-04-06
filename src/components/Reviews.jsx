import React from 'react';
import { motion } from 'framer-motion';
import { reviews } from '../data/reviews';

const ReviewCard = ({ review }) => {
  return (
    <motion.div 
      className={`review-card ${review.featured ? 'featured-review' : ''}`}
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="review-stars">
        {[...Array(review.rating)].map((_, i) => (
          <span key={i}>★</span>
        ))}
      </div>
      <span className="quote-mark">"</span>
      <p className="review-text">{review.text}</p>
      <div className="reviewer">
        <img className="reviewer-avatar" src={review.avatar} alt={review.name} />
        <div>
          <p className="reviewer-name">{review.name}</p>
          <p className="reviewer-stay">{review.stay}</p>
        </div>
      </div>
    </motion.div>
  );
};

const Reviews = () => {
  return (
    <section className="reviews-section">
      <div className="reviews-inner">
        <div className="reviews-top">
          <div>
            <p className="section-label">Guest Stories</p>
            <h2 className="section-title">What Our <em>Guests</em> Say</h2>
          </div>
          <div className="slider-controls">
            <button className="slider-btn" aria-label="Previous">
              <svg viewBox="0 0 24 24"><polyline points="15,18 9,12 15,6"/></svg>
            </button>
            <button className="slider-btn" aria-label="Next">
              <svg viewBox="0 0 24 24"><polyline points="9,18 15,12 9,6"/></svg>
            </button>
          </div>
        </div>

        <div className="reviews-grid">
          {reviews.map(review => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
