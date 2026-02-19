import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();
  const [searchData, setSearchData] = useState({
    from: '',
    to: '',
    date: '',
    passengers: 1
  });

  const handleChange = (e) => {
    setSearchData({
      ...searchData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchData.from && searchData.to && searchData.date) {
      localStorage.setItem('searchData', JSON.stringify(searchData));
      navigate('/search');
    }
  };

  return (
    <div className="container">
      <div className="search-form">
        <h2>Search Flights</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>From</label>
              <select name="from" value={searchData.from} onChange={handleChange} required>
                <option value="">Select City</option>
                <option value="Delhi">Delhi</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Bangalore">Bangalore</option>
                <option value="Chennai">Chennai</option>
                <option value="Kolkata">Kolkata</option>
              </select>
            </div>
            
            <div className="form-group">
              <label>To</label>
              <select name="to" value={searchData.to} onChange={handleChange} required>
                <option value="">Select City</option>
                <option value="Delhi">Delhi</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Bangalore">Bangalore</option>
                <option value="Chennai">Chennai</option>
                <option value="Kolkata">Kolkata</option>
              </select>
            </div>
            
            <div className="form-group">
              <label>Date</label>
              <input 
                type="date" 
                name="date" 
                value={searchData.date} 
                onChange={handleChange}
                min={new Date().toISOString().split('T')[0]}
                required 
              />
            </div>
            
            <div className="form-group">
              <label>Passengers</label>
              <input 
                type="number" 
                name="passengers" 
                value={searchData.passengers} 
                onChange={handleChange}
                min="1"
                max="9"
                required 
              />
            </div>
          </div>
          
          <button type="submit">Search Flights</button>
        </form>
      </div>
    </div>
  );
}

export default Home;
