import React from 'react';

function Offers() {
  const offers = [
    {
      id: 1,
      title: "Domestic Flight Sale",
      discount: "30% OFF",
      description: "Book domestic flights and save up to 30% on your travel",
      code: "DOMESTIC30",
      validity: "Valid till 31st Dec 2024"
    },
    {
      id: 2,
      title: "Weekend Special",
      discount: "25% OFF",
      description: "Travel on weekends and get flat 25% discount",
      code: "WEEKEND25",
      validity: "Valid on Sat-Sun bookings"
    },
    {
      id: 3,
      title: "First Booking Offer",
      discount: "₹1000 OFF",
      description: "Get ₹1000 off on your first flight booking",
      code: "FIRST1000",
      validity: "For new users only"
    },
    {
      id: 4,
      title: "Group Booking",
      discount: "40% OFF",
      description: "Book for 5+ passengers and save 40%",
      code: "GROUP40",
      validity: "Minimum 5 passengers"
    }
  ];

  return (
    <div className="container">
      <h2 className="page-title">Special Offers & Deals</h2>
      <p className="page-subtitle">Save more on your flight bookings with our exclusive offers</p>
      
      <div className="offers-grid">
        {offers.map(offer => (
          <div key={offer.id} className="offer-card">
            <div className="offer-badge">{offer.discount}</div>
            <h3>{offer.title}</h3>
            <p>{offer.description}</p>
            <div className="offer-code">
              <span>Code:</span> <strong>{offer.code}</strong>
            </div>
            <div className="offer-validity">{offer.validity}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Offers;
