import React from 'react';
import { Award } from 'lucide-react';
import './Excellence.css';

const Excellence = () => {
  return (
    <section className="section pb-0">
      <div className="container">
        <div className="excellence-container">
          
          <div className="excellence-left">
            <div className="excellence-image-wrapper">
              <img 
                src="https://images.unsplash.com/photo-1594824432258-16629fd303ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Dr. Emily Carter at desk" 
                className="excellence-image"
              />
              
              <div className="experience-badge">
                <svg viewBox="0 0 100 100" className="spinning-text">
                  <path id="curve" d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" fill="transparent" />
                  <text fontSize="10" fill="white" letterSpacing="2">
                    <textPath href="#curve" startOffset="0%">
                      • YEARS OF EXPERIENCE • 15+ 
                    </textPath>
                  </text>
                </svg>
                <div className="badge-center-text">15+</div>
              </div>
            </div>
          </div>
          
          <div className="excellence-right">
            <h2 className="excellence-title">Excellence through<br/>dedication</h2>
            
            <ul className="excellence-list">
              <li>
                <div className="icon-wrapper"><Award size={14} /></div>
                <span>Board-Certified in family medicine</span>
              </li>
              <li>
                <div className="icon-wrapper"><Award size={14} /></div>
                <span>Research excellence in women's health</span>
              </li>
              <li>
                <div className="icon-wrapper"><Award size={14} /></div>
                <span>Telemedicine innovation award</span>
              </li>
              <li>
                <div className="icon-wrapper"><Award size={14} /></div>
                <span>Award for chronic disease management</span>
              </li>
              <li>
                <div className="icon-wrapper"><Award size={14} /></div>
                <span>Leadership in preventive medicine</span>
              </li>
            </ul>
            
            <button className="excellence-btn">Learn more about me</button>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Excellence;
