import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Mail, Phone, Calendar, Info, CheckCircle } from 'lucide-react';
import './BookingModal.css';

const BookingModal = ({ isOpen, onClose, stay, selectedRoom }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: localStorage.getItem('zomestay_phone') || '+91 98765 43210'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState({});

  // Dates (Using hardcoded placeholder for now as requested)
  const bookingDates = "Oct 12 - Oct 15, 2025";

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      // Refresh phone from local storage if needed
      setFormData(prev => ({ 
        ...prev, 
        phone: localStorage.getItem('zomestay_phone') || prev.phone 
      }));
    } else {
      document.body.style.overflow = 'unset';
      if (isSuccess) {
        // Reset after a delay if closed
        setTimeout(() => setIsSuccess(false), 500);
      }
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen, isSuccess]);

  const validateForm = () => {
    let newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitting(true);
      // Simulate API call
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSuccess(true);
      }, 1500);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="booking-modal-overlay">
        <motion.div 
          className="booking-modal-content"
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        >
          <button className="modal-close-btn" onClick={onClose}>
            <X size={24} />
          </button>

          {!isSuccess ? (
            <div className="modal-inner">
              <div className="modal-header">
                <h2 className="modal-title">Confirm Your Stay</h2>
                <p className="modal-subtitle">Review your luxury retreat details below.</p>
              </div>

              {/* Pre-filled Details (Read-only) */}
              <div className="modal-data-section">
                <div className="data-item">
                  <div className="data-icon"><Info size={18} /></div>
                  <div className="data-info">
                    <label>Selected Stay</label>
                    <p>{stay.title} {selectedRoom ? `— ${selectedRoom.title}` : ''}</p>
                  </div>
                </div>
                <div className="data-item">
                  <div className="data-icon"><Calendar size={18} /></div>
                  <div className="data-info">
                    <label>Planned Dates</label>
                    <p>{bookingDates}</p>
                  </div>
                </div>
              </div>

              {/* Input Form */}
              <form className="booking-modal-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="fullName">Full Name</label>
                  <div className={`input-wrapper ${errors.fullName ? 'has-error' : ''}`}>
                    <User size={18} />
                    <input 
                      type="text" 
                      id="fullName" 
                      placeholder="Jane Doe"
                      value={formData.fullName}
                      onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                    />
                  </div>
                  {errors.fullName && <span className="error-text">{errors.fullName}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <div className={`input-wrapper ${errors.email ? 'has-error' : ''}`}>
                    <Mail size={18} />
                    <input 
                      type="email" 
                      id="email" 
                      placeholder="jane@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                  {errors.email && <span className="error-text">{errors.email}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Mobile Number</label>
                  <div className={`input-wrapper ${errors.phone ? 'has-error' : ''}`}>
                    <Phone size={18} />
                    <input 
                      type="tel" 
                      id="phone" 
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                  {errors.phone && <span className="error-text">{errors.phone}</span>}
                </div>

                <button 
                  type="submit" 
                  className="btn-primary confirm-booking-btn"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Processing..." : "Confirm Booking"}
                </button>

                <p className="modal-footer-note">
                  By confirming, you agree to Zomestay’s Terms of Service and Privacy Policy.
                </p>
              </form>
            </div>
          ) : (
            <motion.div 
              className="booking-success-state"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="success-icon-wrap">
                <CheckCircle size={64} color="var(--gold)" />
              </div>
              <h2 className="modal-title">Booking Confirmed!</h2>
              <p className="modal-subtitle">
                Your reservation for <strong>{stay.title}</strong> has been secured. A confirmation email has been sent to <strong>{formData.email}</strong>.
              </p>
              <button className="btn-primary" onClick={onClose} style={{ marginTop: '32px', width: '100%' }}>
                Done
              </button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default BookingModal;
