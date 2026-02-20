import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { caseStudies } from '../data/caseStudies';
import './CaseStudy.css';

const CaseStudy = () => {
  const { slug } = useParams();
  const study = caseStudies[slug];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!study) {
    return (
      <div className="section case-not-found">
        <h2>Case study not found</h2>
        <Link to="/" className="btn btn-primary mt-4">Return Home</Link>
      </div>
    );
  }

  return (
    <div className="case-study-page">
      <div className="container case-study-header">
        <Link to="/" className="back-link">
          <ArrowLeft size={16} /> Back to Home
        </Link>
        <span className="case-meta">{study.meta}</span>
        <h1 className="case-title">{study.title}</h1>
      </div>

      <div className="container case-image-container">
        <img src={study.image} alt={study.title} className="case-main-img" />
      </div>

      <div className="container case-content-container">
        <div className="case-content-grid">
          {/* Main Content */}
          <div className="case-main-content">
            {study.content.map((section, idx) => (
              <div key={idx} className="case-section">
                <h3 className="section-heading">{section.heading}</h3>
                <p className="section-text">{section.text}</p>
              </div>
            ))}
          </div>

          {/* Sidebar */}
          <div className="case-sidebar">
            <div className="sidebar-card">
              <h4>More case studies</h4>
              <ul className="more-studies-list">
                {Object.keys(caseStudies)
                  .filter(key => key !== slug)
                  .map(otherSlug => (
                    <li key={otherSlug}>
                      <Link to={`/case-study/${otherSlug}`} className="other-study-link">
                        {caseStudies[otherSlug].title}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaseStudy;
