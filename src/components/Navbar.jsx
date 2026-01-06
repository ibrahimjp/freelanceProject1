import { useState, useEffect } from "react";

function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="navbar">
      <div className="navbar-container">
        <div className="navbar-left">
          <button
            className={`hamburger ${open ? "is-active" : ""}`}
            aria-label="Toggle menu"
            aria-expanded={open}
            aria-controls="primary-navigation"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="hamburger-box">
              <span className="hamburger-inner" />
            </span>
          </button>
        </div>
        
        <div className="navbar-center">
          <div className="logo">PGStay</div>
        </div>
        
        <div className="navbar-right">
          <nav id="primary-navigation" className={`nav-links ${open ? "open" : ""}`}>
            <a href="#" className="active" onClick={() => setOpen(false)}>
              Home
            </a>
            <a href="#" onClick={() => setOpen(false)}>About</a>
            <a href="#" onClick={() => setOpen(false)}>Rooms</a>
            <a href="#" onClick={() => setOpen(false)}>News</a>
            <a href="#" onClick={() => setOpen(false)}>Pages</a>
            <button className="btn-light" onClick={() => setOpen(false)}>Contact Us</button>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Navbar;


