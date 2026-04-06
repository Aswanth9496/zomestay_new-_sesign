import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const PropertyCard = ({ stay }) => {
  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    console.log('Added to wishlist:', stay.id);
  };

  return (
    <Link to={`/property/${stay.id}`} className="property-card-link" style={{ textDecoration: 'none', color: 'inherit' }}>
      <motion.div 
        className="property-card"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="card-image-wrap">
          <img src={stay.image} alt={stay.title} />
          <span className="card-badge">{stay.badge}</span>
          <button className="card-wishlist" aria-label="Save" onClick={handleWishlist}>
            <svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" fill="none" stroke="currentColor" strokeWidth="1.6"/></svg>
          </button>
        </div>
        <div className="card-body">
          <p className="card-location">
            <svg viewBox="0 0 24 24"><path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z"/><circle cx="12" cy="10" r="3"/></svg>
            {stay.location}
          </p>
          <h3 className="card-title">{stay.title}</h3>
          <div className="card-meta">
            <div className="card-price">
              <span className="card-price-amount">{stay.price}</span>
              <span className="card-price-label">per night</span>
            </div>
            <div className="card-rating">
              <span className="star">★</span> {stay.rating} · {stay.reviews} reviews
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

export default PropertyCard;
