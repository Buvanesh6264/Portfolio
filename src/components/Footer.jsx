import { memo } from "react";
import "../style/Footer.css";
import { FaEnvelope, FaLinkedin, FaGithub } from "react-icons/fa";

const Footer = () => (
  <footer className="footer">
    <div className="footer-links">
      <a
        href="https://www.linkedin.com/in/buvanesh-m-3a976b212"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
      >
        <FaLinkedin />
      </a>
      <a href="https://github.com/Buvanesh6264" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
        <FaGithub />
      </a>
      <a href="mailto:bbuvanesh19@gmail.com" aria-label="Email">
        <FaEnvelope />
      </a>
    </div>
    <p>
      © {new Date().getFullYear()} Designed with <span className="red-heart">❤️</span> by{" "}
      <span className="gradient-text">Buvanesh M</span>
    </p>
  </footer>
);

export default memo(Footer);
