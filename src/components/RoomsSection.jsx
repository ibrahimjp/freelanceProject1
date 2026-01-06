function RoomsSection() {
  return (
    <section className="rooms">
      <div className="section-head">
        <h2>Hostel rooms</h2>
        <button className="btn-light">View all rooms</button>
      </div>

      <div className="room-grid">
        <div className="room-card">
          <div className="room-image-wrapper">
            <img src="/assets/image2.png" alt="Bed in 6-Bed Room with Shared Bathroom" />
            <span className="price">₹1800 / 1 night</span>
          </div>
          <h3>Bed in 6-Bed Room with Shared Bathroom</h3>
          <div className="room-details">
            <div className="detail-item">
              <span className="detail-icon">👥</span>
              <span>2 Sleeps</span>
            </div>
            <div className="detail-item">
              <span className="detail-icon">🛏️</span>
              <span>1 bunk bed</span>
            </div>
          </div>
          <a href="#" className="availability-link">See availability →</a>
        </div>

        <div className="room-card">
          <div className="room-image-wrapper">
            <img src="/assets/image3.png" alt="Double Room with Private Bathroom" />
            <span className="price">₹3500 / 1 night</span>
          </div>
          <h3>Double Room with Private Bathroom</h3>
          <div className="room-details">
            <div className="detail-item">
              <span className="detail-icon">👥</span>
              <span>2 Sleeps</span>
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
            <span className="price">₹4500 / 1 night</span>
          </div>
          <h3>Double Room with Private Bathroom</h3>
          <div className="room-details">
            <div className="detail-item">
              <span className="detail-icon">👥</span>
              <span>2 Sleeps</span>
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


