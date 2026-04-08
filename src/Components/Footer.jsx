import React from 'react'
import './Footer.css'
import { FaInstagramSquare } from "react-icons/fa";
import { FaSquareFacebook } from "react-icons/fa6";
import { FaSnapchatSquare } from "react-icons/fa";
import { FaSquareTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <div>
      <footer className="footer bg-dark text-light pt-5 pb-3" data-aos="fade-up">
      <div className="container">
        <div className="row">

          {/* About Section */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold">About Us</h5>
            <p>
              We provide high-quality content and services. Follow us for more updates
              and stay connected with our community.
            </p>
          </div>

          {/* Links Section */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold">Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="/" className="footer-link">Home</a></li>
              <li><a href="/" className="footer-link">About</a></li>
              <li><a href="/" className="footer-link">Services</a></li>
              <li><a href="/" className="footer-link">Contact</a></li>
            </ul>
          </div>

          {/* Social Section */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold">Follow Us</h5>
            <div className="d-flex gap-3">
              <a href="/" className="social-icon"><FaInstagramSquare /></a>
              <a href="/" className="social-icon"><FaSquareFacebook /></a>
              <a href="/" className="social-icon"><FaSnapchatSquare /></a>
              <a href="/" className="social-icon"><FaSquareTwitter /></a>
            </div>
          </div>

        </div>

        <hr className="border-light" />

        <div className="text-center">
          <p className="mb-0">
            © 2026 FEANS | All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
    </div>
  )
}

export default Footer
