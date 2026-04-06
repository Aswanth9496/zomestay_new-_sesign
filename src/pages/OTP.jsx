import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import './OTP.css';

const OTP = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const phoneNumber = location.state?.phoneNumber || '+91 98765 43210';
  
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(60);
  const [isResendDisabled, setIsResendDisabled] = useState(true);
  
  const inputRefs = [
    useRef(null), useRef(null), useRef(null),
    useRef(null), useRef(null), useRef(null)
  ];

  useEffect(() => {
    let interval;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else {
      setIsResendDisabled(false);
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleChange = (index, value) => {
    if (/^\d?$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      // Auto-focus next
      if (value !== '' && index < 5) {
        inputRefs[index + 1].current.focus();
      }
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && otp[index] === '' && index > 0) {
      inputRefs[index - 1].current.focus();
    }
  };

  const handleResend = () => {
    setTimer(60);
    setIsResendDisabled(true);
    // Add logic to resend OTP
  };

  const handleVerify = (e) => {
    e.preventDefault();
    const otpString = otp.join('');
    console.log('Verifying OTP:', otpString);
    if (otpString.length === 6) {
      // Logic for verification
      localStorage.setItem('zomestay_phone', phoneNumber);
      alert('OTP Verified Successfully!');
      navigate('/');
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { 
        duration: 0.6, 
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  return (
    <section className="otp-page">
      <div className="signup-bg-circle circle-1"></div>
      <div className="signup-bg-circle circle-2"></div>

      <motion.div 
        className="otp-container"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <button className="back-btn" onClick={() => navigate(-1)} style={{ position: 'absolute', top: '32px', left: '32px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--ash-green)' }}>
          <ArrowLeft size={20} />
        </button>

        <div className="otp-header">
          <h2 className="otp-title">Verify Account</h2>
          <p className="otp-subtitle">
            We've sent a 6-digit code to <br />
            <strong>{phoneNumber}</strong>
          </p>
        </div>

        <form onSubmit={handleVerify}>
          <div className="otp-input-container">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={inputRefs[index]}
                type="text"
                inputMode="numeric"
                maxLength={1}
                className={`otp-digit ${digit ? 'filled' : ''}`}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
              />
            ))}
          </div>

          <div className="otp-timer">
            {timer > 0 ? (
              <span>Resend code in 0:{timer.toString().padStart(2, '0')}</span>
            ) : (
              <span>Didn't receive a code? 
                <button 
                  type="button" 
                  className="resend-btn" 
                  onClick={handleResend}
                  disabled={isResendDisabled}
                >
                  Resend OTP
                </button>
              </span>
            )}
          </div>

          <motion.button 
            type="submit" 
            className="btn-primary verify-btn"
            disabled={otp.some(d => d === '')}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            style={{ opacity: otp.some(d => d === '') ? 0.6 : 1 }}
          >
            Verify & Continue
            <Check size={18} style={{ marginLeft: '8px' }} />
          </motion.button>
        </form>

        <div style={{ marginTop: '32px', fontSize: '0.8rem', color: 'var(--ash-green-light)' }}>
          Need help? <Link to="/signup" style={{ color: 'var(--ash-green)', fontWeight: 500 }}>Contact Support</Link>
        </div>
      </motion.div>
    </section>
  );
};

export default OTP;
