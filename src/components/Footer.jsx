import React from 'react';
import { HeartPulse, MapPin, Phone, Mail, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#" className="brand footer-logo">
              <HeartPulse size={28} className="brand-icon" />
              <span>DoctorPro</span>
            </a>
            <p className="footer-description">
              Providing exceptional, personalized medical care to help you live a healthier, happier life.
            </p>
            <div className="social-links">
              <a href="#" className="social-link"><Facebook size={20} /></a>
              <a href="#" className="social-link"><Twitter size={20} /></a>
              <a href="#" className="social-link"><Instagram size={20} /></a>
              <a href="#" className="social-link"><Linkedin size={20} /></a>
            </div>
          </div>

          <div className="footer-links">
            <h4 className="footer-heading">Quick Links</h4>
            <ul>
              <li><a href="#about">About Me</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#testimonials">Testimonials</a></li>
              <li><a href="#blog">Blog & Insights</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4 className="footer-heading">Our Services</h4>
            <ul>
              <li><a href="#">Primary Care</a></li>
              <li><a href="#">Chronic Management</a></li>
              <li><a href="#">Pediatric Care</a></li>
              <li><a href="#">Geriatric Care</a></li>
              <li><a href="#">Telemedicine</a></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h4 className="footer-heading">Contact Info</h4>
            <div className="contact-item">
              <MapPin size={20} className="contact-icon" />
              <span>123 Medical Center Blvd, Suite 400<br />New York, NY 10001</span>
            </div>
            <div className="contact-item">
              <Phone size={20} className="contact-icon" />
              <span>+1 (555) 123-4567</span>
            </div>
            <div className="contact-item">
              <Mail size={20} className="contact-icon" />
              <span>hello@doctorpro.com</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} DoctorPro. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
