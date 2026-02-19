import React from 'react';

function Footer() {
  return (
    <footer>
      <div className="footer-content">
        <div className="footer-section">
          <h4>Quick Links</h4>
          <a href="/">Home</a>
          <a href="/search">Search Flights</a>
          <a href="/my-bookings">My Bookings</a>
          <a href="/offers">Offers</a>
        </div>
        
        <div className="footer-section">
          <h4>Support</h4>
          <a href="/help">Help & FAQ</a>
          <a href="/about">About Us</a>
          <a href="/contact">Contact Us</a>
        </div>
        
        <div className="footer-section">
          <h4>Contact</h4>
          <p>Email: support@flightreservation.com</p>
          <p>Phone: +91 1800-123-4567</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2024 Flight Reservation System. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
