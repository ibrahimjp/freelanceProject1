function Footer() {
  return (
    <footer className="footer">
      <div className="footer-column">
        <h3 className="footer-logo">PGStay</h3>
        <p className="footer-description">Affordable, secure PGs for students near your campus.</p>
      </div>

      <div className="footer-column">
        <h4 className="footer-title">Quick links</h4>
        <div className="footer-links">
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Rooms</a>
          <a href="#">News</a>
        </div>
      </div>

      <div className="footer-column">
        <h4 className="footer-title">Contact Us</h4>
        <div className="footer-contact">
          <p>
            Velocity, beside TechNext Women PG, opp. Prestige, Kariyammana
            Agrahara, Bellandur, Bengaluru, Karnataka 560037
            <br />
            Call to find PGs near your campus
          </p>
          <p className="footer-phone">(329) 580-7077</p>
        </div>
      </div>

      <div className="footer-column follow">
        <h4 className="footer-title">Follow Us</h4>
        <p className="footer-social-text">Facebook · Instagram · Twitter</p>
        <div className="foot-icons">
          <a href="#" className="social-icon" aria-label="Facebook">
            <i className="fa-brands fa-facebook" />
          </a>
          <a href="#" className="social-icon" aria-label="Instagram">
            <i className="fa-brands fa-instagram" />
          </a>
          <a href="#" className="social-icon" aria-label="Twitter">
            <i className="fa-brands fa-twitter" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;


