import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Booking() {
  const navigate = useNavigate();
  const [bookingData, setBookingData] = useState(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('bookingData'));
    if (!data || !data.flight) {
      navigate('/');
      return;
    }
    setBookingData(data);
  }, [navigate]);

  const handleProceed = () => {
    navigate('/passenger-details');
  };

  if (!bookingData) return null;

  const { flight, from, to, date, passengers } = bookingData;
  const totalPrice = flight.price * passengers;

  return (
    <div className="container">
      <div className="booking-summary">
        <h2>Flight Details</h2>
        <div className="summary-row">
          <span>Airline:</span>
          <span>{flight.airline}</span>
        </div>
        <div className="summary-row">
          <span>Flight Number:</span>
          <span>{flight.flightNumber}</span>
        </div>
        <div className="summary-row">
          <span>Route:</span>
          <span>{from} → {to}</span>
        </div>
        <div className="summary-row">
          <span>Departure:</span>
          <span>{flight.departure}</span>
        </div>
        <div className="summary-row">
          <span>Arrival:</span>
          <span>{flight.arrival}</span>
        </div>
        <div className="summary-row">
          <span>Duration:</span>
          <span>{flight.duration}</span>
        </div>
        <div className="summary-row">
          <span>Date:</span>
          <span>{date}</span>
        </div>
        <div className="summary-row">
          <span>Passengers:</span>
          <span>{passengers}</span>
        </div>
        <div className="summary-row">
          <span>Total Price:</span>
          <span>₹{totalPrice}</span>
        </div>
      </div>
      
      <button onClick={handleProceed}>Proceed to Passenger Details</button>
    </div>
  );
}

export default Booking;
