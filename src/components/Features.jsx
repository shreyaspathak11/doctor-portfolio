import React from 'react';
import { UserCheck, ShieldCheck, HeartHandshake, Video, Stethoscope } from 'lucide-react';
import './Features.css';

const featuresData = [
  {
    icon: <UserCheck size={28} />,
    title: 'Personalized care',
    description: 'Tailored medical treatment plans designed specifically for your unique health profile and lifestyle needs.'
  },
  {
    icon: <Stethoscope size={28} />,
    title: 'Comprehensive services',
    description: 'From routine check-ups to chronic disease management, providing a wide range of medical services.'
  },
  {
    icon: <ShieldCheck size={28} />,
    title: 'Experienced & certified',
    description: 'Board-certified professionals with over 15 years of experience delivering high-quality healthcare.'
  },
  {
    icon: <HeartHandshake size={28} />,
    title: 'Compassionate approach',
    description: 'We believe in treating patients with empathy, respect, and deep understanding of their concerns.'
  },
  {
    icon: <Video size={28} />,
    title: 'Convenient telemedicine',
    description: 'Access top-tier healthcare from the comfort of your home with our secure virtual appointments.'
  }
];

const Features = () => {
  return (
    <section className="section bg-light" id="about">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="section-title">Why choose me?</h2>
          <p className="section-subtitle">
            Dedicated to providing exceptional healthcare with a focus on your overall well-being and long-term health.
          </p>
        </div>
        
        <div className="features-grid">
          {featuresData.map((feature, index) => (
            <div 
              className="feature-card animate-fade-in" 
              key={index}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="feature-icon">
                {feature.icon}
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
