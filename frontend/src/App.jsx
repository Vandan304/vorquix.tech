import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Toaster } from 'sonner';
import PageLoader from './components/PageLoader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ExpertiseStrip from './components/ExpertiseStrip';
import TechStackStrip from './components/TechStackStrip';
import AboutSection from './components/AboutSection';
import FeaturedWorkSection from './components/FeaturedWorkSection';
import WhyChooseSection from './components/WhyChooseSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ProjectInquiryModal from './components/ProjectInquiryModal';

export default function App() {
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryService, setInquiryService] = useState('');

  const handleOpenInquiry = (serviceLabel = '') => {
    setInquiryService(serviceLabel);
    setInquiryOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <Toaster richColors position="top-right" />
      <div className="min-h-screen bg-white text-[#02123B]">
        <PageLoader />
        <Navbar onOpenInquiry={handleOpenInquiry} />
        <main>
          <Hero onOpenInquiry={handleOpenInquiry} />
          <ExpertiseStrip />
          <AboutSection onOpenInquiry={handleOpenInquiry} />
          <TechStackStrip />
          <FeaturedWorkSection onOpenInquiry={handleOpenInquiry} />
          <WhyChooseSection />
          <ContactSection preselectedService={inquiryService} />
        </main>
        <Footer />
        <ProjectInquiryModal
          isOpen={inquiryOpen}
          initialService={inquiryService}
          onClose={() => setInquiryOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
