import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp } from 'lucide-react';
import type { CaseStudy } from '../types';

interface CaseStudyCardProps {
  caseStudy: CaseStudy;
  featured?: boolean;
}

export const CaseStudyCard: React.FC<CaseStudyCardProps> = ({ caseStudy, featured }) => (
  <Link 
    to={`/case-studies/${caseStudy.id}`}
    className={`group block bg-slate-50 dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 transition-all hover:-translate-y-1 hover:shadow-xl ${
      featured ? 'lg:flex' : ''
    }`}
  >
    <div className={`p-8 ${featured ? 'lg:w-1/2' : ''}`}>
      <div className="flex items-center gap-3 mb-4">
        <img src={caseStudy.clientLogo} alt={caseStudy.clientName} className="w-12 h-12 rounded-lg" />
        <div>
          <h3 className="font-bold text-slate-900 dark:text-white">{caseStudy.clientName}</h3>
          <p className="text-sm text-slate-500">{caseStudy.industry}</p>
        </div>
      </div>
      
      <p className="text-slate-600 dark:text-slate-400 mb-6 line-clamp-2">{caseStudy.problem}</p>
      
      <div className={`grid gap-4 ${featured ? 'grid-cols-1' : 'grid-cols-3'}`}>
        {caseStudy.results.map((result) => (
          <div key={result.metric} className="text-center p-4 bg-white dark:bg-slate-800 rounded-xl">
            <div className="flex items-center justify-center gap-1 text-emerald-600 font-bold text-2xl">
              <TrendingUp size={20} />
              {result.value}
            </div>
            <div className="text-xs text-slate-500 mt-1">{result.metric}</div>
          </div>
        ))}
      </div>
    </div>
    
    {featured && (
      <div className="lg:w-1/2 bg-slate-100 dark:bg-slate-800 p-8 flex items-center">
        <div>
          <p className="text-lg text-slate-700 dark:text-slate-300 italic mb-4">"{caseStudy.testimonial.quote}"</p>
          <p className="font-semibold text-slate-900 dark:text-white">{caseStudy.testimonial.author}</p>
          <p className="text-sm text-slate-500">{caseStudy.testimonial.role}</p>
        </div>
      </div>
    )}
    
    <div className="px-8 pb-8">
      <span className="inline-flex items-center gap-2 text-blue-600 font-semibold group-hover:gap-3 transition-all">
        View Case Study <ArrowRight size={18} />
      </span>
    </div>
  </Link>
);