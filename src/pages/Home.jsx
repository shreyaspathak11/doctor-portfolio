import React from 'react';
import Hero from '../components/Hero';
import Excellence from '../components/Excellence';
import Features from '../components/Features';
import Services from '../components/Services';
import ClinicTiming from '../components/ClinicTiming';
import Testimonials from '../components/Testimonials';
import Blog from '../components/Blog';

const Home = () => {
  return (
    <>
      <Hero />
      <Excellence />
      <Features />
      <Services />
      <ClinicTiming />
      <Testimonials />
      <Blog />
    </>
  );
};

export default Home;
