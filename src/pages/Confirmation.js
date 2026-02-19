import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Confirmation() {
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    const currentBooking = JSON.parse(localStorage.getItem('currentBooking'));
    if (!currentBooking) {
      navigate('/');
      return;
    }
    setBooking(currentBooking);
    localStorage.removeItem('searchData');
    localStorage.removeItem('bookingData');
    localStorage.removeItem('currentBooking');
  }, [navigate]);

  if (!booking) return null;

  return (
    <div className="container">
      <div className="confirmation-box">
        <h2>Booking Confirmed!</h2>
        <div className="booking-id">Booking ID: {booking.bookingId}</div>
        <p>Your flight has been successfully booked.</p>
        <br />
        
        <div className="booking-summary">
          <h3>Booking Summary</h3>
          <div className="summary-row">
            <span>Flight:</span>
            <span>{booking.flight.airline} - {booking.flight.flightNumber}</span>
          </div>
          <div className="summary-row">
            <span>Route:</span>
            <span>{booking.from} → {booking.to}</span>
          </div>
          <div className="summary-row">
            <span>Date:</span>
            <span>{booking.date}</span>
          </div>
          <div className="summary-row">
            <span>Departure:</span>
            <span>{booking.flight.departure}</span>
          </div>
          <div className="summary-row">
            <span>Passengers:</span>
            <span>{booking.passengers}</span>
          </div>
          <div className="summary-row">
            <span>Total Amount:</span>
            <span>₹{booking.flight.price * booking.passengers}</span>
          </div>
        </div>
        <br />
        
        <button onClick={() => navigate('/')}>Book Another Flight</button>
        <button onClick={() => navigate('/my-bookings')} style={{marginLeft: '10px'}}>View My Bookings</button>
      </div>
    </div>
  );
}

export default Confirmation;
