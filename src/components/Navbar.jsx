import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav id="mainNav" className={scrolled ? 'scrolled' : ''}>
      <Link to="/" className="nav-logo">Zomestay</Link>
      <ul className="nav-links">
        <li><Link to="/">Stays</Link></li>
        <li><a href="#">Experiences</a></li>
        <li><a href="#">Collections</a></li>
        <li><a href="#">Journal</a></li>
      </ul>
      <Link to="/signup" className="nav-cta">Sign In</Link>
    </nav>
  );
};

export default Navbar;
