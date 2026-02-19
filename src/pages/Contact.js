import React, { useState } from 'react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  return (
    <div className="container">
      <div className="contact-page">
        <h2>Contact Us</h2>
        <p>Have questions? We'd love to hear from you.</p>
        <br />
        
        <div className="contact-info">
          <p><strong>Email:</strong> support@flightreservation.com</p>
          <p><strong>Phone:</strong> +91 1800-123-4567</p>
          <p><strong>Address:</strong> 123 Aviation Street, New Delhi, India</p>
        </div>
        <br />
        
        <form onSubmit={handleSubmit} className="contact-form">
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows="5"
              required
            ></textarea>
          </div>
          
          <button type="submit">Send Message</button>
          {submitted && <div className="success">Message sent successfully!</div>}
        </form>
      </div>
    </div>
  );
}

export default Contact;
