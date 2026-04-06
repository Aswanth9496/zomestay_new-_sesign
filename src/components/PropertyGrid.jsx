import React from 'react';
import { Link } from 'react-router-dom';
import PropertyCard from './PropertyCard';
import { stays as defaultStays } from '../data/stays';

const PropertyGrid = ({ staysList, hideHeader = false }) => {
  const displayStays = staysList || defaultStays;

  return (
    <section className="section properties-section">
      <div className="section-inner">
        {!hideHeader && (
          <div className="grid-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '48px' }}>
            <div className="grid-header-left">
              <p className="section-label">Handpicked for You</p>
              <h2 className="section-title" style={{ marginBottom: 0 }}>Exceptional <em>Properties</em><br />Around the World</h2>
            </div>
            <Link to="/explore" className="view-all">View All Properties →</Link>
          </div>
        )}
        <div className="property-grid">
          {displayStays.map(stay => (
            <PropertyCard key={stay.id} stay={stay} />
          ))}
        </div>
        {displayStays.length === 0 && (
          <div className="no-results" style={{ textAlign: 'center', padding: '60px 0', color: 'var(--ash-green-light)', fontFamily: 'Jost, sans-serif' }}>
            <p>No properties found matching your criteria.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default PropertyGrid;
