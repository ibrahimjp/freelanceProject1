function FeaturesSection() {
  return (
    <section className="features">
      <div className="features-text">
        <div className="texts">
          <h2>Student-friendly amenities</h2>
          <p>Designed for students: quiet study corners, meals, laundry, and reliable WiFi for academic life.</p>
        </div>
        <div className="features-list">
          <div className="feature-item">
            <div className="feature-icon-wrapper">
              <span className="feature-icon">📶</span>
            </div>
            <span className="feature-text">High-speed WiFi included</span>
          </div>
          <div className="feature-item">
            <div className="feature-icon-wrapper">
              <span className="feature-icon">📍</span>
            </div>
            <span className="feature-text">Close to campus and public transport</span>
          </div>
          <div className="feature-item">
            <div className="feature-icon-wrapper">
              <span className="feature-icon">🧳</span>
            </div>
            <span className="feature-text">On-site laundry and meal options</span>
          </div>
          <div className="feature-item">
            <div className="feature-icon-wrapper">
              <span className="feature-icon">🅿️</span>
            </div>
            <span className="feature-text">24/7 security and study spaces</span>
          </div>
        </div>
        <div className="features-actions">
          <button className="btn-primary">Book a Room</button>
          <a href="#" className="more-link">Learn more →</a>
        </div>
      </div>

      <div className="features-img">
        <div className="image-wrapper">
          <img src="/assets/image5.png" alt="Features" />
          <div className="play-button">
            <div className="play-icon"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturesSection;


