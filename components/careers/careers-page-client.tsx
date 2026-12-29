'use client';

import { useState } from 'react';
import { CareersHero } from './careers-hero';
import { CareersAccordion } from './careers-accordion';
import { CultureValues } from './culture-values';
import { ApplicationForm } from './application-form';
import { careerPositions } from '@/lib/careers-data';

export function CareersPageClient() {
  const [selectedPosition, setSelectedPosition] = useState<string>('');

  const handleSelectPosition = (posTitle: string) => {
    setSelectedPosition(posTitle);
  };

  return (
    <div className="relative min-h-screen">
      {/* 1. Hero Section */}
      <CareersHero />

      {/* 2. Open Positions (Accordion) */}
      <CareersAccordion onSelectPosition={handleSelectPosition} />

      {/* 3. Culture & Values strip */}
      <CultureValues />

      {/* 4. Candidate Application Form (only while there are open roles) */}
      {careerPositions.length > 0 && (
        <ApplicationForm
          selectedPosition={selectedPosition}
          onPositionChange={setSelectedPosition}
        />
      )}
    </div>
  );
}
