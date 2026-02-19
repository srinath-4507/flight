import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Payment() {
  const navigate = useNavigate();
  const [bookingData, setBookingData] = useState(null);
  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: ''
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('bookingData'));
    if (!data || !data.passengerDetails) {
      navigate('/');
      return;
    }
    setBookingData(data);
  }, [navigate]);

  const handleChange = (e) => {
    setPaymentData({
      ...paymentData,
      [e.target.name]: e.target.value
    });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (paymentData.cardNumber.length !== 16 || isNaN(paymentData.cardNumber)) {
      newErrors.cardNumber = 'Card number must be 16 digits';
    }
    
    if (paymentData.cardName.trim().length < 3) {
      newErrors.cardName = 'Enter valid cardholder name';
    }
    
    if (!/^\d{2}\/\d{2}$/.test(paymentData.expiryDate)) {
      newErrors.expiryDate = 'Format: MM/YY';
    }
    
    if (paymentData.cvv.length !== 3 || isNaN(paymentData.cvv)) {
      newErrors.cvv = 'CVV must be 3 digits';
    }
    
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    
    const bookingId = 'BK' + Date.now();
    const finalBooking = {
      ...bookingData,
      bookingId: bookingId,
      bookingDate: new Date().toLocaleDateString()
    };
    
    const existingBookings = JSON.parse(localStorage.getItem('bookings')) || [];
    existingBookings.push(finalBooking);
    localStorage.setItem('bookings', JSON.stringify(existingBookings));
    localStorage.setItem('currentBooking', JSON.stringify(finalBooking));
    
    navigate('/confirmation');
  };

  if (!bookingData) return null;

  const totalPrice = bookingData.flight.price * bookingData.passengers;

  return (
    <div className="container">
      <div className="payment-form">
        <h2>Payment Details</h2>
        <p>Total Amount: ₹{totalPrice}</p>
        <br />
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Card Number</label>
            <input
              type="text"
              name="cardNumber"
              value={paymentData.cardNumber}
              onChange={handleChange}
              maxLength="16"
              placeholder="1234567890123456"
              required
            />
            {errors.cardNumber && <div className="error">{errors.cardNumber}</div>}
          </div>
          
          <div className="form-group">
            <label>Cardholder Name</label>
            <input
              type="text"
              name="cardName"
              value={paymentData.cardName}
              onChange={handleChange}
              placeholder="John Doe"
              required
            />
            {errors.cardName && <div className="error">{errors.cardName}</div>}
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>Expiry Date</label>
              <input
                type="text"
                name="expiryDate"
                value={paymentData.expiryDate}
                onChange={handleChange}
                placeholder="MM/YY"
                maxLength="5"
                required
              />
              {errors.expiryDate && <div className="error">{errors.expiryDate}</div>}
            </div>
            
            <div className="form-group">
              <label>CVV</label>
              <input
                type="text"
                name="cvv"
                value={paymentData.cvv}
                onChange={handleChange}
                placeholder="123"
                maxLength="3"
                required
              />
              {errors.cvv && <div className="error">{errors.cvv}</div>}
            </div>
          </div>
          
          <button type="submit">Complete Payment</button>
        </form>
      </div>
    </div>
  );
}

export default Payment;
