import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Phone } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <a href="#" className="brand">
          <div className="brand-logo-custom">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="0" y="8" width="8" height="8" rx="2" fill="#1e88e5"/>
              <rect x="8" y="0" width="8" height="8" rx="2" fill="#102a43"/>
              <rect x="8" y="8" width="8" height="8" rx="2" fill="#102a43"/>
              <rect x="8" y="16" width="8" height="8" rx="2" fill="#102a43"/>
              <rect x="16" y="8" width="8" height="8" rx="2" fill="#102a43"/>
            </svg>
          </div>
          <span style={{ color: '#102a43', fontWeight: 800 }}>DoctorPro</span>
        </a>
        
        <div className={`nav-links ${mobileMenuOpen ? 'active' : ''}`}>
          <a href="#home" className="nav-link active-link" onClick={() => setMobileMenuOpen(false)}>Home</a>
          <a href="#about" className="nav-link" onClick={() => setMobileMenuOpen(false)}>About me</a>
          <a href="#pages" className="nav-link has-dropdown" onClick={() => setMobileMenuOpen(false)}>Pages <ChevronDown size={16} /></a>
          <a href="#service" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Service</a>
        </div>

        <button className="nav-call-btn" style={{ display: mobileMenuOpen ? 'none' : 'flex' }}>
          <Phone size={16} />
          <span>Call on: 185 555 666</span>
        </button>

        <button 
          className="mobile-toggle" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
