import React from 'react';
import { Star } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-background"></div>
      
      {/* Massive Title behind image */}
      <h1 className="huge-title">Dr. Emily Carter</h1>
      
      <div className="container hero-container">
        
        {/* Left Content */}
        <div className="hero-left animate-fade-in">
          <div className="review-badge">
            <div className="star-icon-wrapper">
              <Star size={14} fill="#2563eb" color="#2563eb" />
            </div>
            <span><strong>4.9/5</strong> from over <strong>120</strong> reviews</span>
          </div>
          
          <h2 className="hero-subtitle">
            <span className="text-blue">Doctor of Osteopathic<br />Medicine</span> (D.O.), Your Trusted<br />Family Medicine Doctor
          </h2>
        </div>
        
        {/* Center Image */}
        <div className="hero-center animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="circular-image-wrapper">
            <img 
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Dr. Emily Carter" 
              className="center-profile"
            />
          </div>
        </div>
        
        {/* Right Content */}
        <div className="hero-right animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <p className="hero-description">
            With over 15 years of experience, Dr. Carter<br />
            is dedicated to providing compassionate,<br />
            patient-centered care for individuals of all<br />
            ages.
          </p>
          <button className="book-btn">Book an appointment</button>
        </div>
        
      </div>
    </section>
  );
};

export default Hero;
