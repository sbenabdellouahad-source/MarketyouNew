import React from 'react';
import HeroSection from '@/components/home/HeroSection';
import ProblemSection from '@/components/home/ProblemSection';
import DifferenceSection from '@/components/home/DifferenceSection';
import AudienceSection from '@/components/home/AudienceSection';
import StatsSection from '@/components/home/StatsSection';
import FinalCTA from '@/components/home/FinalCTA';

export default function Home() {
  return (
    <>
      <HeroSection />
      <ProblemSection />
      <DifferenceSection />
      <AudienceSection />
      <StatsSection />
      <FinalCTA />
    </>
  );
}
