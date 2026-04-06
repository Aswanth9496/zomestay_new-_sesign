import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  MapPin, Star, Share, Heart, Users, Bed, 
  Bath, Coffee, Wind, Tv, Wifi, CheckCircle2,
  Calendar, CreditCard, ShieldCheck
} from 'lucide-react';
import { stays } from '../data/stays';
import './PropertyDetails.css';

import BookingModal from '../components/BookingModal';

const PropertyDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const stay = stays.find(s => s.id === parseInt(id));
  
  // State for room selection
  const [selectedRoom, setSelectedRoom] = React.useState(stay?.rooms?.[0] || null);

  // State for booking modal
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!stay) {
    return (
      <div className="error-page" style={{ padding: '200px 52px', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.4rem' }}>Stay not found</h2>
        <button onClick={() => navigate('/')} className="btn-primary" style={{ marginTop: '24px' }}>Return Home</button>
      </div>
    );
  }

  const amenityIcons = {
    "Private Pool": <Coffee size={18} />,
    "Spa & Wellness": <Wind size={18} />,
    "Personal Butler": <Users size={18} />,
    "Water Sports": <MapPin size={18} />,
    "Gourmet Dining": <Coffee size={18} />,
    "Fireplace": <Wind size={18} />,
    "Ski-in Access": <MapPin size={18} />,
    "Hot Tub": <Bath size={18} />,
    "Yoga Shala": <Users size={18} />,
    "Wifi": <Wifi size={18} />,
    "TV": <Tv size={18} />
  };

  return (
    <motion.div 
      className="property-details-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="details-container">
        {/* Immersive Gallery */}
        <section className="property-gallery">
          <img src={stay.image} alt={stay.title} className="gallery-item featured-image" />
          {stay.gallery && stay.gallery.slice(0, 2).map((img, index) => (
            <img key={index} src={img} alt={`${stay.title} ${index + 1}`} className="gallery-item" />
          ))}
          {!stay.gallery && (
            <>
              <img src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=85" alt="Placeholder 1" className="gallery-item" />
              <img src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=85" alt="Placeholder 2" className="gallery-item" />
            </>
          )}
        </section>

        {/* Header Information */}
        <div className="details-header">
          <div className="details-title-wrap">
            <p className="section-label" style={{ marginBottom: '12px' }}>{stay.badge} · Curated Luxury</p>
            <h1 className="details-title">{stay.title}</h1>
            <div className="details-location">
              <MapPin size={14} />
              {stay.location}
            </div>
          </div>
          
          <div className="details-actions" style={{ display: 'flex', gap: '12px' }}>
            <button className="slider-btn" title="Share"><Share size={18} /></button>
            <button className="slider-btn" title="Save"><Heart size={18} /></button>
          </div>
        </div>

        {/* Main Grid: Content | Booking Sidebar */}
        <div className="details-main-grid">
          <div className="details-content-left">
            
            {/* Info Strip */}
            <div className="info-strip">
              <div className="info-item">
                <Users size={20} />
                <span>{stay.details?.guests || 2} Guests</span>
              </div>
              <div className="info-item">
                <Bed size={20} />
                <span>{stay.details?.bedrooms || 1} Bedrooms</span>
              </div>
              <div className="info-item">
                <CheckCircle2 size={20} />
                <span>Private Retreat</span>
              </div>
            </div>

            {/* Overview Section */}
            <section className="details-section">
              <h2 className="content-section-title">Overview</h2>
              <p className="details-description">
                {stay.description || "Discover an unparalleled level of luxury and privacy. This meticulously curated stay offers breathtaking views, contemporary design, and bespoke services tailored to your every need. Experience the best that the destination has to offer from the comfort of our exclusive property."}
              </p>
            </section>

            {/* Amenities Section */}
            <section className="details-section">
              <h2 className="content-section-title">Exclusive Amenities</h2>
              <div className="amenities-grid">
                {(stay.amenities || ["Wifi", "Private Pool", "Coffee Machine", "Air Conditioning"]).map((amenity, index) => (
                  <div key={index} className="amenity-item">
                    {amenityIcons[amenity] || <CheckCircle2 size={18} />}
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Room Categories Section */}
            {stay.rooms && (
              <section className="details-section">
                <h2 className="content-section-title">Choose Your Suite</h2>
                <div className="room-selector-grid">
                  {stay.rooms.map((room) => (
                    <div 
                      key={room.id} 
                      className={`room-option-card ${selectedRoom?.id === room.id ? 'active' : ''}`}
                      onClick={() => setSelectedRoom(room)}
                    >
                      <div className="room-card-img-wrap">
                        <img src={room.image} alt={room.title} />
                      </div>
                      <div className="room-card-info">
                        <div className="room-card-header">
                          <h4>{room.title}</h4>
                          <span className="room-card-price">{room.price}</span>
                        </div>
                        <p className="room-card-desc">{room.description}</p>
                      </div>
                      <div className="room-card-status">
                        {selectedRoom?.id === room.id ? (
                          <span className="selected-tag"><CheckCircle2 size={14} /> Selected</span>
                        ) : (
                          <span className="select-link">Select Suite</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Host Section */}
            <section className="details-section" style={{ padding: '32px', background: 'var(--off-white)', borderRadius: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <img 
                  src={`https://ui-avatars.com/api/?name=${stay.host?.name || "Zomestay"}&background=4a5e52&color=fff`} 
                  alt="Host" 
                  style={{ width: '64px', height: '64px', borderRadius: '50%' }}
                />
                <div>
                  <h4 style={{ fontFamily: 'Jost, sans-serif', fontSize: '1.1rem', marginBottom: '4px' }}>Hosted by {stay.host?.name || "Zomestay Luxury"}</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--ash-green-light)' }}>
                    Verified Luxury Host · <Star size={12} fill="var(--gold)" color="var(--gold)" /> {stay.host?.rating || 4.9} rating
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* Sticky Booking Sidebar */}
          <aside className="details-sidebar">
            <div className="booking-card">
              <div className="booking-price">
                <span className="amount">{selectedRoom ? selectedRoom.price : stay.price}</span>
                <span className="label">per night</span>
              </div>
              
              {selectedRoom && (
                <div className="selected-room-summary" style={{ marginBottom: '20px', padding: '12px', background: 'var(--off-white)', borderRadius: '8px', fontSize: '0.85rem' }}>
                  <p style={{ color: 'var(--ash-green)', fontWeight: '500' }}>Selected Suite:</p>
                  <p style={{ color: 'var(--charcoal)' }}>{selectedRoom.title}</p>
                </div>
              )}

              <div className="booking-form">
                <div className="form-field">
                  <label>Dates</label>
                  <div className="form-input" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Calendar size={16} />
                    <span>Select dates</span>
                  </div>
                </div>
                <div className="form-field">
                  <label>Guests</label>
                  <div className="form-input">
                    {stay.details?.guests || 2} guest(s)
                  </div>
                </div>
              </div>

              <button 
                className="btn-primary booking-btn"
                onClick={() => setIsModalOpen(true)}
              >
                Reserve Property
              </button>

              <div className="booking-note">
                <p>Won't be charged yet</p>
              </div>

              <div style={{ marginTop: '24px', paddingTop: '24px', borderTop: '1px solid var(--cream)' }}>
                <div className="info-item" style={{ fontSize: '0.8rem', marginBottom: '12px' }}>
                  <ShieldCheck size={16} />
                  <span>Quality Assured by Zomestay</span>
                </div>
                <div className="info-item" style={{ fontSize: '0.8rem' }}>
                  <CreditCard size={16} />
                  <span>Secure Payments Only</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <BookingModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        stay={stay}
        selectedRoom={selectedRoom}
      />
    </motion.div>
  );
};
;

export default PropertyDetails;
