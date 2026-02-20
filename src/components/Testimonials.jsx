import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { testimonialsData as successStories } from '../data/testimonials';
import './Testimonials.css';

const Testimonials = () => {
  return (
    <section className="section bg-white" id="testimonials">
      <div className="container">
        <div className="success-header">
          <h2 className="success-title">Patient success stories</h2>
          <button className="btn btn-outline success-btn">
            View all case study
          </button>
        </div>
        
        <div className="success-slider">
          <div className="success-track">
            {successStories.map((item, index) => (
              <div 
                className={`success-card ${item.type === 'image' ? 'image-card' : 'text-card'}`} 
                key={index}
              >
                {item.type === 'image' ? (
                  <img src={item.image} alt={item.alt} className="success-image" />
                ) : (
                  <div className="success-content">
                    <h3 className="success-card-title">{item.title}</h3>
                    <p className="success-card-desc">{item.description}</p>
                    <Link to={`/case-study/${item.slug}`} className="success-link">
                      {item.linkText} <ArrowRight size={16} />
                    </Link>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
