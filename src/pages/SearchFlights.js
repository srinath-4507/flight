import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { flights } from '../data/flights';

function SearchFlights() {
  const navigate = useNavigate();
  const [searchData, setSearchData] = useState(null);
  const [filteredFlights, setFilteredFlights] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('searchData'));
    if (!data) {
      navigate('/');
      return;
    }
    setSearchData(data);
    
    const filtered = flights.filter(
      flight => flight.from === data.from && flight.to === data.to
    );
    setFilteredFlights(filtered);
  }, [navigate]);

  const handleSelectFlight = (flight) => {
    const bookingData = {
      ...searchData,
      flight: flight
    };
    localStorage.setItem('bookingData', JSON.stringify(bookingData));
    navigate('/booking');
  };

  if (!searchData) return null;

  return (
    <div className="container">
      <h2>Available Flights: {searchData.from} to {searchData.to}</h2>
      <p>Date: {searchData.date} | Passengers: {searchData.passengers}</p>
      <br />
      
      {filteredFlights.length === 0 ? (
        <div className="no-bookings">
          <p>No flights available for this route.</p>
        </div>
      ) : (
        <div className="flight-list">
          {filteredFlights.map(flight => (
            <div key={flight.id} className="flight-card">
              <div className="flight-info">
                <div className="flight-route">
                  {flight.airline} - {flight.flightNumber}
                </div>
                <div className="flight-details">
                  {flight.from} ({flight.departure}) → {flight.to} ({flight.arrival})
                </div>
                <div className="flight-details">
                  Duration: {flight.duration} | Seats Available: {flight.seats}
                </div>
              </div>
              <div className="flight-price">₹{flight.price}</div>
              <button onClick={() => handleSelectFlight(flight)}>Select</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SearchFlights;
