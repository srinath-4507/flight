import React, { useState, useEffect } from 'react';

function MyBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const savedBookings = JSON.parse(localStorage.getItem('bookings')) || [];
    setBookings(savedBookings);
  }, []);

  return (
    <div className="container">
      <h2>My Bookings</h2>
      <br />
      
      {bookings.length === 0 ? (
        <div className="no-bookings">
          <p>No bookings found.</p>
        </div>
      ) : (
        <div className="bookings-table">
          <table>
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Flight</th>
                <th>Route</th>
                <th>Date</th>
                <th>Passengers</th>
                <th>Amount</th>
                <th>Booking Date</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking, index) => (
                <tr key={index}>
                  <td>{booking.bookingId}</td>
                  <td>{booking.flight.airline} - {booking.flight.flightNumber}</td>
                  <td>{booking.from} → {booking.to}</td>
                  <td>{booking.date}</td>
                  <td>{booking.passengers}</td>
                  <td>₹{booking.flight.price * booking.passengers}</td>
                  <td>{booking.bookingDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default MyBookings;
