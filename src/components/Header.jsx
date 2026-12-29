import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import LampToggle from "./LampToggle";
import "../style/Header.css";
import { sectionPath } from "../data/sections";

const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

const Header = ({ activeSection, darkMode, setDarkMode }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            Buvanesh<span className="gradient-text">.</span>M
          </Link>

          <nav className={`nav ${isMenuOpen ? "open" : ""}`}>
            <ul className="nav-list">
              {navItems.map((item) => (
                <li key={item.id}>
                  <Link
                    to={sectionPath(item.id)}
                    onClick={() => setIsMenuOpen(false)}
                    className={`nav-link ${activeSection === item.id ? "active" : ""}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-actions">
            <LampToggle darkMode={darkMode} setDarkMode={setDarkMode} />
            <button
              className="menu-toggle"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
            >
              <div className={`hamburger ${isMenuOpen ? "open" : ""}`}>
                <span></span>
                <span></span>
                <span></span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
