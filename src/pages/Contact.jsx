import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Instagram, Facebook, Linkedin, Twitter, Plus, Minus } from 'lucide-react';
import './Contact.css';

const faqs = [
  {
    question: "Do you offer same-day appointments?",
    answer: "I offer limited same-day appointments for urgent cases. Please call the clinic early in the day to check availability."
  },
  {
    question: "How do I transfer my medical records to your clinic?",
    answer: "To transfer your medical records, you can request that your previous healthcare provider send them to me directly. i can also provide you with a release form to authorize the transfer of your records."
  },
  {
    question: "How can I book an appointment?",
    answer: "You can book an appointment by calling my clinic directly, using our online booking system, or through my mobile app. I recommend booking in advance to ensure availability."
  },
  {
    question: "How long are typical wait times at the clinic?",
    answer: "My clinic strives to keep wait times under 15 minutes, which may vary depending on the day's schedule and emergencies. I recommend arriving a few minutes early for your appointment."
  },
  {
    question: "How do I prepare for a routine check-up?",
    answer: "For routine check-ups, I recommend wearing comfortable clothing and bringing any questions you may have about your health. If you're seeing the doctor for specific symptoms, jot down details of your symptoms to discuss."
  }
];

const Contact = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? -1 : index);
  };

  return (
    <div className="contact-page">
      <div className="contact-hero-background"></div>
      
      <div className="container relative z-10 pt-32 pb-24">
        {/* Header Section */}
        <div className="contact-header">
          <h1 className="contact-title">Connect with Dr.<br/>Emily Carter</h1>
          
          <div className="contact-intro">
            <p>I'd love to hear from you! Whether you have questions, feedback, or just want to say hello, feel free to reach out.</p>
            <div className="contact-socials">
              <a href="#" className="social-icon"><Instagram size={18} /></a>
              <a href="#" className="social-icon"><Facebook size={18} /></a>
              <a href="#" className="social-icon"><Linkedin size={18} /></a>
              <a href="#" className="social-icon"><Twitter size={18} /></a>
            </div>
          </div>
        </div>

        {/* Contact Cards */}
        <div className="contact-cards-grid">
          {/* Phone Card */}
          <div className="contact-card dark-card">
            <div className="contact-card-icon">
              <Phone size={24} color="#0b1528" />
            </div>
            <h3>I am just a call away</h3>
            <a href="tel:(91)125879786" className="contact-link underline">(91) 125 879 786</a>
          </div>

          {/* Email Card */}
          <div className="contact-card light-card">
            <div className="contact-card-icon dark-bg">
              <Mail size={24} color="white" />
            </div>
            <h3>Email me anytime</h3>
            <a href="mailto:example@gmail.com" className="contact-link underline">example@gmail.com</a>
          </div>

          {/* Location Card */}
          <div className="contact-card blue-card">
            <div className="contact-card-icon light-bg">
              <MapPin size={24} color="#3b82f6" />
            </div>
            <h3>Where did you find me?</h3>
            <p className="contact-text">544 Honey Creek Rd., West Des Moines, IA 50265</p>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="faq-section">
          <h2 className="faq-title">Frequently asked questions</h2>
          
          <div className="faq-accordion">
            {faqs.map((faq, index) => {
              const isActive = activeIndex === index;
              return (
                <div 
                  key={index} 
                  className={`faq-item ${isActive ? 'active' : ''}`}
                >
                  <button 
                    className="faq-question-btn" 
                    onClick={() => toggleAccordion(index)}
                  >
                    <span className="faq-question">{faq.question}</span>
                    <span className="faq-icon">
                      {isActive ? <Minus size={20} /> : <Plus size={20} />}
                    </span>
                  </button>
                  
                  <div 
                    className="faq-answer-wrapper"
                    style={{
                      maxHeight: isActive ? '500px' : '0',
                      opacity: isActive ? 1 : 0
                    }}
                  >
                    <p className="faq-answer">{faq.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
