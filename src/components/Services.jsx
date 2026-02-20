import React from 'react';
import { Activity, Baby, Users, ArrowRight } from 'lucide-react';
import './Services.css';

const services = [
  {
    icon: <Activity size={32} />,
    title: 'Chronic disease management',
    description: 'Ongoing care and monitoring for conditions like diabetes, hypertension, and asthma to improve quality of life.'
  },
  {
    icon: <Baby size={32} />,
    title: 'Pediatric care',
    description: 'Comprehensive medical care for infants, children, and adolescents, including check-ups and vaccinations.'
  },
  {
    icon: <Users size={32} />,
    title: 'Geriatric care',
    description: 'Specialized healthcare focused on the unique medical needs and well-being of older adults.'
  }
];

const Services = () => {
  return (
    <section className="section" id="services">
      <div className="container">
        <div className="services-header">
          <div>
            <h2 className="section-title">Quality care options</h2>
            <p className="services-subtitle">
              Comprehensive medical services designed to support you at every stage of life.
            </p>
          </div>
          <button className="btn btn-outline">
            View All Services <ArrowRight size={18} />
          </button>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card animate-fade-in" key={index} style={{ animationDelay: `${index * 0.15}s` }}>
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <a href="#" className="service-link">
                Learn more <ArrowRight size={16} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
