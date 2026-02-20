import React from 'react';
import { CalendarClock, PhoneCall } from 'lucide-react';
import './ClinicTiming.css';

const ClinicTiming = () => {
  return (
    <section className="section timing-section pt-0" style={{ paddingTop: '0' }}>
      <div className="container">
        <div className="timing-container animate-fade-in">
          <div className="timing-content">
            <h2 className="timing-title">Clinic timing</h2>
            <p className="timing-description">
              We offer flexible hours to ensure you get the care you need when it's most convenient for you.
            </p>
            
            <ul className="timing-list">
              <li>
                <span>Monday - Friday</span>
                <span className="time">8:00 AM - 6:00 PM</span>
              </li>
              <li>
                <span>Saturday</span>
                <span className="time">9:00 AM - 2:00 PM</span>
              </li>
              <li>
                <span>Sunday</span>
                <span className="time closed">Closed</span>
              </li>
            </ul>
          </div>
          
          <div className="timing-cta-box">
            <div className="cta-icon-wrapper">
              <CalendarClock size={32} />
            </div>
            <h3>Time's not flexible?</h3>
            <p>Don't worry, we offer telemedicine appointments outside of regular clinical hours.</p>
            <button className="btn btn-primary w-100 mb-3" style={{ width: '100%', marginBottom: '1.5rem' }}>
              Book Telemedicine
            </button>
            <div className="contact-info">
              <PhoneCall size={18} />
              <span>+1 (555) 123-4567</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClinicTiming;
