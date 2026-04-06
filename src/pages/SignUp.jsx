import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Globe } from 'lucide-react';
import './SignUp.css';

const countryCodes = [
  { code: '+91', flag: '🇮🇳', name: 'India' },
  { code: '+1', flag: '🇺🇸', name: 'USA' },
  { code: '+44', flag: '🇬🇧', name: 'UK' },
  { code: '+971', flag: '🇦🇪', name: 'UAE' },
  { code: '+61', flag: '🇦🇺', name: 'Australia' },
  { code: '+65', flag: '🇸🇬', name: 'Singapore' },
  { code: '+81', flag: '🇯🇵', name: 'Japan' },
  { code: '+49', flag: '🇩🇪', name: 'Germany' },
  { code: '+33', flag: '🇫🇷', name: 'France' },
  { code: '+1', flag: '🇨🇦', name: 'Canada' },
];

const SignUp = () => {
  const [selectedCountry, setSelectedCountry] = useState(countryCodes[0]);
  const [mobileNumber, setMobileNumber] = useState('');
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.8, 
        ease: [0.16, 1, 0.3, 1],
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Sending OTP to:', selectedCountry.code + mobileNumber);
    // Navigate to OTP page with state
    navigate('/otp', { state: { phoneNumber: selectedCountry.code + mobileNumber } });
  };

  return (
    <section className="signup-page">
      {/* Dynamic Background */}
      <div className="signup-bg-circle circle-1"></div>
      <div className="signup-bg-circle circle-2"></div>

      <motion.div 
        className="signup-container"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="signup-header" variants={itemVariants}>
          <Link to="/" className="signup-logo">Zomestay</Link>
          <p className="signup-subtitle">Experience luxury stays across the globe.</p>
        </motion.div>

        <motion.form className="signup-form" onSubmit={handleSubmit} variants={itemVariants}>
          <div className="input-group">
            <label className="input-label">Continue with mobile</label>
            <div className="phone-input-wrapper">
              <select 
                className="country-selector"
                value={selectedCountry.code}
                onChange={(e) => {
                  const country = countryCodes.find(c => c.code === e.target.value);
                  setSelectedCountry(country);
                }}
              >
                {countryCodes.map((c, i) => (
                  <option key={i} value={c.code}>
                    {c.flag} {c.code}
                  </option>
                ))}
              </select>
              <input 
                type="tel" 
                className="mobile-input" 
                placeholder="98765 43210"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, ''))}
                maxLength={12}
                required
              />
            </div>
          </div>

          <motion.button 
            type="submit" 
            className="btn-primary signup-btn"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Send OTP
            <ArrowRight size={16} />
          </motion.button>
        </motion.form>

        <motion.div className="signup-footer" variants={itemVariants}>
          <p>Already have an account?<Link to="/signup">Log in</Link></p>
        </motion.div>

        <motion.div 
          className="signup-terms" 
          variants={itemVariants} 
          style={{ marginTop: '24px', fontSize: '0.7rem', color: '#a0a0a0', lineHeight: 1.5 }}
        >
          By continuing, you agree to our <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.
        </motion.div>
      </motion.div>
    </section>
  );
};

export default SignUp;
