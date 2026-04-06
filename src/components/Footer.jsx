import React from 'react';

const Footer = () => {
  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-top">
          <div>
            <div className="footer-brand-name">Zomestay</div>
            <p className="footer-tagline">The world's finest stays, thoughtfully curated. From misty mountain retreats to sun-drenched overwater villas.</p>
            <div className="footer-social">
              <div className="social-icon" title="Instagram">
                <svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </div>
              <div className="social-icon" title="Pinterest">
                <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.65 7.86 6.39 9.29-.09-.78-.17-1.98.04-2.83.18-.77 1.22-5.16 1.22-5.16s-.31-.63-.31-1.56c0-1.46.85-2.55 1.9-2.55.9 0 1.33.67 1.33 1.48 0 .9-.57 2.25-.87 3.5-.25 1.05.52 1.9 1.54 1.9 1.85 0 3.09-2.37 3.09-5.17 0-2.14-1.44-3.63-3.5-3.63-2.38 0-3.78 1.79-3.78 3.64 0 .72.28 1.49.62 1.91.07.08.08.15.06.23l-.23.93c-.04.15-.13.18-.29.11-1.06-.49-1.72-2.05-1.72-3.29 0-2.67 1.94-5.13 5.6-5.13 2.94 0 5.22 2.09 5.22 4.88 0 2.92-1.84 5.26-4.38 5.26-.86 0-1.66-.44-1.93-.97l-.53 1.96c-.19.73-.71 1.64-1.05 2.2.79.24 1.62.38 2.49.38 5.52 0 10-4.48 10-10S17.52 2 12 2z"/></svg>
              </div>
              <div className="social-icon" title="LinkedIn">
                <svg viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
              </div>
              <div className="social-icon" title="Twitter / X">
                <svg viewBox="0 0 24 24"><path d="M4 4l16 16M4 20L20 4"/></svg>
              </div>
            </div>
          </div>
          <div>
            <p className="footer-col-title">Discover</p>
            <ul className="footer-links">
              <li><a href="#">Beach Escapes</a></li>
              <li><a href="#">Mountain Retreats</a></li>
              <li><a href="#">City Sanctuaries</a></li>
              <li><a href="#">Wilderness Lodges</a></li>
              <li><a href="#">Heritage Estates</a></li>
              <li><a href="#">Wellness Retreats</a></li>
            </ul>
          </div>
          <div>
            <p className="footer-col-title">Company</p>
            <ul className="footer-links">
              <li><a href="#">Our Story</a></li>
              <li><a href="#">Curation Standards</a></li>
              <li><a href="#">The Journal</a></li>
              <li><a href="#">Partnerships</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Press</a></li>
            </ul>
          </div>
          <div>
            <p className="footer-col-title">Support</p>
            <ul className="footer-links">
              <li><a href="#">Contact Concierge</a></li>
              <li><a href="#">Booking Help</a></li>
              <li><a href="#">Cancellation Policy</a></li>
              <li><a href="#">List Your Property</a></li>
              <li><a href="#">Trust & Safety</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="footer-copy">© 2025 Zomestay. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Use</a>
            <a href="#">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
