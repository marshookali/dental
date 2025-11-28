import React from 'react';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import ServicesSection from '../components/ServicesSection';
import ExperienceSection from '../components/ExperienceSection';
import GallerySection from '../components/GallerySection';
import ProductsSection from '../components/ProductsSection';
import BookingSection from '../components/BookingSection';

const HomePage = () => {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <ExperienceSection />
      <GallerySection />
      <ProductsSection />
      <BookingSection />
    </main>
  );
};

export default HomePage;