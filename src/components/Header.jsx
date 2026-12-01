
import { useState } from "react";

export default function Header({ onDemo }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header>
      <div className="wrap nav">
        <a
          className="logo"
          href="#top"
          aria-label="Ritvam home"
          onClick={closeMenu}
        >
          Ritvam
        </a>

        {/* Desktop Navigation */}
        <a className="l desktop-link" href="#platform">
          Platform
        </a>

        <a className="l desktop-link" href="#capabilities">
          Capabilities
        </a>

        <a className="l desktop-link" href="#about">
          About
        </a>

        <button
          className="btn demo-btn"
          onClick={() => {
            closeMenu();
            onDemo();
          }}
        >
          Request Demo
        </button>

        {/* Mobile Menu Button */}
        <button
          className={`menu-toggle ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        id="mobile-menu"
        className={`mobile-menu ${menuOpen ? "open" : ""}`}
      >
        <a href="#platform" onClick={closeMenu}>
          Platform
        </a>

        <a href="#capabilities" onClick={closeMenu}>
          Capabilities
        </a>

        <a href="#about" onClick={closeMenu}>
          About
        </a>
      </div>
    </header>
  );
}
