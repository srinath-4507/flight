import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function Header() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    setUser(currentUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setUser(null);
    window.location.href = '/';
  };

  return (
    <header>
      <div className="header-container">
        <div className="logo">✈️ Flight Reservation</div>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/search">Search Flights</Link>
          <Link to="/my-bookings">My Bookings</Link>
          <Link to="/offers">Offers</Link>
          <Link to="/help">Help</Link>
          {user ? (
            <>
              <span className="user-name">Hi, {user.name}</span>
              <button onClick={handleLogout} className="logout-btn">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Header;
