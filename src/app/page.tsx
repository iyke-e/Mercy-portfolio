import React from 'react';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { MetricsBand } from '@/components/MetricsBand';
import { CapabilitiesSection } from '@/components/CapabilitiesSection';
import { ContentCraftSection } from '@/components/ContentCraftSection';
import { WorkSection } from '@/components/WorkSection';
import { AboutSection } from '@/components/AboutSection';
import { PlansSection } from '@/components/PlansSection';
import { ContactFooter } from '@/components/ContactFooter';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-canvas text-espresso">
      <Navbar />
      <main>
        <HeroSection />
        <MetricsBand />
        <CapabilitiesSection />
        <ContentCraftSection />
        <WorkSection />
        <AboutSection />
        <PlansSection />
      </main>
      <ContactFooter />
    </div>
  );
}
