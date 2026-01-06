function RoomsSection() {
  return (
    <section className="rooms">
      <div className="section-head">
        <h2>PG Rooms & Accommodation</h2>
        <button className="btn-light">View all PGs</button>
      </div>

      <div className="room-grid">
        <div className="room-card">
          <div className="room-image-wrapper">
            <img src="/assets/image2.png" alt="Bed in 6-Bed Room with Shared Bathroom" />
            <span className="price">₹1800 / month</span>
          </div>
          <h3>Bed in 6-Sharing PG (Shared Bathroom)</h3>
          <div className="room-details">
            <div className="detail-item">
              <span className="detail-icon">👥</span>
              <span>1 Occupant</span>
            </div>
            <div className="detail-item">
              <span className="detail-icon">🛏️</span>
              <span>Bunk bed</span>
            </div>
          </div>
          <a href="#" className="availability-link">See availability →</a>
        </div>

        <div className="room-card">
          <div className="room-image-wrapper">
            <img src="/assets/image3.png" alt="Double Room with Private Bathroom" />
            <span className="price">₹3500 / month</span>
          </div>
          <h3>Double Sharing with Attached Bathroom</h3>
          <div className="room-details">
            <div className="detail-item">
              <span className="detail-icon">👥</span>
              <span>2 Occupants</span>
            </div>
            <div className="detail-item">
              <span className="detail-icon">🛏️</span>
              <span>2 twin beds</span>
            </div>
          </div>
          <a href="#" className="availability-link">See availability →</a>
        </div>

        <div className="room-card">
          <div className="room-image-wrapper">
            <img src="/assets/image4.png" alt="Double Room with Private Bathroom" />
            <span className="price">₹4500 / month</span>
          </div>
          <h3>Private Single Room with Attached Bathroom</h3>
          <div className="room-details">
            <div className="detail-item">
              <span className="detail-icon">👥</span>
              <span>1 Occupant</span>
            </div>
            <div className="detail-item">
              <span className="detail-icon">🛏️</span>
              <span>2 twin beds</span>
            </div>
          </div>
          <a href="#" className="availability-link">See availability →</a>
        </div>
      </div>
    </section>
  );
}

export default RoomsSection;


