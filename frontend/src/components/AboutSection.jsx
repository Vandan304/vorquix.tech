import React from 'react';
import AboutHero from './about/AboutHero';
import OurStorySection from './about/OurStorySection';
import MissionVisionSection from './about/MissionVisionSection';
import CoreValuesSection from './about/CoreValuesSection';
import AboutExpertiseSection from './about/AboutExpertiseSection';
import AboutProcessSection from './about/AboutProcessSection';
import AboutCTASection from './about/AboutCTASection';

export default function AboutSection({ onOpenInquiry }) {
  return (
    <section id="about" aria-label="About VORQIX" className="relative bg-white">
      <AboutHero onOpenInquiry={onOpenInquiry} />
      <OurStorySection />
      <MissionVisionSection />
      <CoreValuesSection />
      <AboutExpertiseSection />
      <AboutProcessSection />
      <AboutCTASection onOpenInquiry={onOpenInquiry} />
    </section>
  );
}
