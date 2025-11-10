// src/component/Footer.jsx
import React from "react";
import "../style/footer.css";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-col">
          <h2>FASHION</h2>
          <p>Your ultimate fashion destination. Trendy collections and stylish designs just for you.</p>
        </div>

        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Customer Support</h3>
          <ul>
            <li><Link to="/help">Help Center</Link></li>
            <li><Link to="/returns">Returns</Link></li>
            <li><Link to="/privacy">Privacy Policy</Link></li>
            <li><Link to="/terms">Terms & Conditions</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Follow Us</h3>
          <div className="social-icons">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-facebook-f"></i>
            </a>
            <a
              href="https://www.instagram.com/harshitzangid?igsh=MXRmaGt0Z3dsMDJqdw%3D%3D&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-instagram"></i>
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-twitter"></i>
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-youtube"></i>
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} FASHION. All rights reserved.</p>
        <p style={{ fontSize: "14px", marginTop: "8px" }}>
          Designed & Developed with ❤️ by <strong>Harshit Jangid</strong>. Follow me on{" "}
          <a
            href="https://www.instagram.com/harshitzangid?igsh=MXRmaGt0Z3dsMDJqdw%3D%3D&utm_source=qr"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#ff6a00", textDecoration: "none", fontWeight: "500" }}
          >
            Instagram
          </a>
          .
        </p>
      </div>
    </footer>
  );
}

export default Footer;
