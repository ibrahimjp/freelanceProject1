function FeaturesSection() {
  return (
    <section className="features">
      <div className="features-text">
        <div className="texts">
          <h2>We have everything you need</h2>
          <p>Posuere morbi leo urna molestie at elementum eu facilisis sed. Diam phasellus vestibulum lorem sed risus ultricies tristique.</p>
        </div>
        <div className="features-list">
          <div className="feature-item">
            <span className="feature-icon">📶</span>
            <span>Free available high speed WiFi</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">📍</span>
            <span>Convenient location in the center</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">🧳</span>
            <span>Free storage of luggage of any size</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">🅿️</span>
            <span>Parking place allocated to you</span>
          </div>
        </div>
        <div className="features-actions">
          <button className="btn-primary">Book now</button>
          <a href="#" className="more-link">More about →</a>
        </div>
      </div>

      <div className="features-img">
        <div className="image-wrapper">
          <img src="/assets/image5.png" alt="Features" />
          <div className="play-button">
            <div className="play-icon">▶</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturesSection;


