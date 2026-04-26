import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

export default function Navbar(props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { to: "/", label: "Home" },
   { to: "/about", label: `About${props.aboutText}` },
    { to: "/services", label: "Services" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <nav className={`navbar-custom ${scrolled ? "navbar-scrolled" : ""}`}>
      <div className="navbar-container">
        {/* Brand Logo */}
        <Link to="/" className="navbar-brand-custom">
          <span className="brand-icon">⬡</span>
          <span className="brand-text">MyBrand</span>
        </Link>

        {/* Desktop Links */}
        <ul className="navbar-links-desktop">
          {navLinks.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                className={`nav-link-custom ${
                  location.pathname === link.to ? "nav-link-active" : ""
                }`}
              >
                {link.label}
                <span className="nav-link-underline"></span>
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <div className="navbar-actions">
          <Link to="/contact" className="btn-cta">
            Get Started
          </Link>
          {/* Hamburger */}
          <button
            className={`hamburger ${menuOpen ? "hamburger-open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${menuOpen ? "mobile-menu-open" : ""}`}>
        {navLinks.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={`mobile-link ${
              location.pathname === link.to ? "mobile-link-active" : ""
            }`}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </Link>
        ))}
        <Link to="/contact" className="btn-cta mobile-cta" onClick={() => setMenuOpen(false)}>
          Get Started
        </Link>
      </div>
    </nav>
  );
}