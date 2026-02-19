import React from 'react';

function Help() {
  const faqs = [
    {
      question: "How do I book a flight?",
      answer: "Enter your travel details on the home page, select a flight from search results, fill passenger details, and complete payment."
    },
    {
      question: "Can I cancel my booking?",
      answer: "Yes, you can cancel your booking from 'My Bookings' section. Cancellation charges may apply based on airline policy."
    },
    {
      question: "How do I get my ticket?",
      answer: "Your e-ticket will be sent to your registered email immediately after successful payment."
    },
    {
      question: "What payment methods are accepted?",
      answer: "We accept all major credit cards, debit cards, and net banking."
    },
    {
      question: "Can I modify my booking?",
      answer: "Yes, you can modify your booking details by contacting our support team."
    },
    {
      question: "Is my payment secure?",
      answer: "Yes, all payments are processed through secure payment gateways with encryption."
    }
  ];

  return (
    <div className="container">
      <h2 className="page-title">Help & Support</h2>
      <p className="page-subtitle">Find answers to commonly asked questions</p>
      
      <div className="help-section">
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div key={index} className="faq-item">
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </div>
          ))}
        </div>
        
        <div className="contact-support">
          <h3>Still need help?</h3>
          <p>Contact our 24/7 support team</p>
          <p><strong>Email:</strong> support@flightreservation.com</p>
          <p><strong>Phone:</strong> +91 1800-123-4567</p>
        </div>
      </div>
    </div>
  );
}

export default Help;
