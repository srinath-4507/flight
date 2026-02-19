import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function PassengerDetails() {
  const navigate = useNavigate();
  const [bookingData, setBookingData] = useState(null);
  const [passengers, setPassengers] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('bookingData'));
    if (!data || !data.flight) {
      navigate('/');
      return;
    }
    setBookingData(data);
    
    const passengerArray = [];
    for (let i = 0; i < data.passengers; i++) {
      passengerArray.push({
        name: '',
        age: '',
        gender: ''
      });
    }
    setPassengers(passengerArray);
  }, [navigate]);

  const handleChange = (index, field, value) => {
    const updatedPassengers = [...passengers];
    updatedPassengers[index][field] = value;
    setPassengers(updatedPassengers);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedBookingData = {
      ...bookingData,
      passengerDetails: passengers
    };
    localStorage.setItem('bookingData', JSON.stringify(updatedBookingData));
    navigate('/payment');
  };

  if (!bookingData) return null;

  return (
    <div className="container">
      <div className="passenger-form">
        <h2>Passenger Details</h2>
        <form onSubmit={handleSubmit}>
          {passengers.map((passenger, index) => (
            <div key={index}>
              <h3>Passenger {index + 1}</h3>
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    value={passenger.name}
                    onChange={(e) => handleChange(index, 'name', e.target.value)}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label>Age</label>
                  <input
                    type="number"
                    value={passenger.age}
                    onChange={(e) => handleChange(index, 'age', e.target.value)}
                    min="1"
                    max="120"
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label>Gender</label>
                  <select
                    value={passenger.gender}
                    onChange={(e) => handleChange(index, 'gender', e.target.value)}
                    required
                  >
                    <option value="">Select</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            </div>
          ))}
          
          <button type="submit">Proceed to Payment</button>
        </form>
      </div>
    </div>
  );
}

export default PassengerDetails;
