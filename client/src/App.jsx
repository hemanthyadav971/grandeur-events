import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import UpcomingEvents from './components/UpcomingEvents';
import Packages from './components/Packages';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Team from './components/Team';
import InquiryForm from './components/InquiryForm';
import FAQ from './components/FAQ';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import BackToTop from './components/BackToTop';
import Footer from './components/Footer';

export default function App() {
  const [preselectedPackage, setPreselectedPackage] = useState('');
  const [preselectedService, setPreselectedService] = useState('');

  const scrollToContact = (pkg = '', srv = '') => {
    if (pkg) setPreselectedPackage(pkg);
    if (srv) setPreselectedService(srv);
    const elem = document.getElementById('contact');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToServices = () => {
    const elem = document.getElementById('services');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slateSubtle text-gray-800 font-sans selection:bg-gold-500 selection:text-navy-950">
      
      {/* Sticky Luxury Navbar */}
      <Navbar onBookClick={() => scrollToContact()} />

      <main className="flex-1">
        {/* Full-width Hero Section */}
        <Hero
          onBookClick={() => scrollToContact()}
          onExploreServices={scrollToServices}
        />

        {/* About Us Section */}
        <About />

        {/* 10 Core Services with Detail Modals */}
        <Services onSelectServiceToBook={(srv) => scrollToContact('', srv)} />

        {/* Upcoming Events Calendar with Category Filters & Registration Modals */}
        <UpcomingEvents />

        {/* 3 Tier Event Packages with Selection */}
        <Packages onSelectPackage={(pkg) => scrollToContact(pkg, '')} />

        {/* Portfolio Image Gallery with Fullscreen Lightbox */}
        <Gallery />

        {/* Customer Reviews & Testimonials Carousel */}
        <Testimonials />

        {/* Executive Team Section */}
        <Team />

        {/* Interactive Inquiry Booking Form & Headquarters Details */}
        <InquiryForm
          preselectedPackage={preselectedPackage}
          preselectedService={preselectedService}
        />

        {/* Expandable FAQs Accordion */}
        <FAQ />
      </main>

      {/* Floating Action Utilities */}
      <FloatingWhatsApp />
      <BackToTop />

      {/* Footer with Newsletter */}
      <Footer />
    </div>
  );
}
