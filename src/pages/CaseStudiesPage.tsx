import React from 'react';
import { useStore } from '../store/useStore';
import { SectionHeader } from '../components/SectionHeader';
import { CaseStudyCard } from '../components/CaseStudyCard';

export const CaseStudiesPage: React.FC = () => {
  const { caseStudies } = useStore();

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 pt-32 pb-24 px-4">
      <div className="max-w-7xl mx-auto">
        <SectionHeader 
          eyebrow="Case Studies"
          title="Proven Results Across Industries"
          description="See how we've helped businesses like yours achieve measurable growth."
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {caseStudies.map((study) => (
            <CaseStudyCard key={study.id} caseStudy={study} />
          ))}
        </div>
      </div>
    </div>
  );
};