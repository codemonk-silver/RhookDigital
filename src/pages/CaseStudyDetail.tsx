import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, TrendingUp, Quote } from 'lucide-react';
import { useStore } from '../store/useStore';
import { SectionHeader } from '../components/SectionHeader';

export const CaseStudyDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { caseStudies } = useStore();
  const caseStudy = caseStudies.find((c) => c.id === id);

  if (!caseStudy) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-32">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Case Study Not Found</h2>
          <Link to="/case-studies" className="text-blue-600 hover:underline">Back to Case Studies</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 pt-32 pb-24">
      {/* Hero Banner */}
      <div className="bg-slate-900 py-20 mb-16">
        <div className="max-w-7xl mx-auto px-4">
          <Link to="/case-studies" className="inline-flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition-colors">
            <ArrowLeft size={18} /> Back to Case Studies
          </Link>
          
          <div className="flex items-center gap-4 mb-6">
            <img src={caseStudy.clientLogo} alt={caseStudy.clientName} className="w-16 h-16 rounded-xl" />
            <div>
              <span className="text-blue-400 text-sm font-semibold uppercase tracking-widest">{caseStudy.industry}</span>
              <h1 className="text-4xl md:text-5xl font-bold text-white">{caseStudy.clientName}</h1>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        {/* Results Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {caseStudy.results.map((result, idx) => (
            <div key={idx} className="bg-blue-600 text-white p-8 rounded-2xl text-center">
              <div className="flex items-center justify-center gap-2 text-4xl font-bold mb-2">
                <TrendingUp size={32} />
                {result.value}
              </div>
              <div className="text-blue-100">{result.metric}</div>
              <div className="text-sm text-blue-200 mt-1">{result.change}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Challenge */}
            <section>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">The Challenge</h2>
              <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">{caseStudy.problem}</p>
            </section>

            {/* Strategy */}
            <section>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Our Strategy</h2>
              <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">{caseStudy.solution}</p>
            </section>

            {/* Results Detail */}
            <section>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Key Results</h2>
              <div className="space-y-4">
                {caseStudy.results.map((result, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-900 rounded-xl">
                    <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center text-green-600 flex-shrink-0">
                      <TrendingUp size={24} />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-slate-900 dark:text-white">{result.value}</div>
                      <div className="text-slate-600 dark:text-slate-400">{result.metric} <span className="text-green-600">({result.change})</span></div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Testimonial */}
            <section className="bg-slate-50 dark:bg-slate-900 p-8 rounded-2xl border-l-4 border-blue-600">
              <Quote size={32} className="text-blue-600 mb-4" />
              <p className="text-xl text-slate-700 dark:text-slate-300 italic mb-6 leading-relaxed">"{caseStudy.testimonial.quote}"</p>
              <div>
                <p className="font-bold text-slate-900 dark:text-white">{caseStudy.testimonial.author}</p>
                <p className="text-slate-500">{caseStudy.testimonial.role}</p>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Client Info */}
            <div className="p-6 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
              <h3 className="font-bold text-slate-900 dark:text-white mb-4">Client Info</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">Industry</span>
                  <span className="text-slate-900 dark:text-white font-medium">{caseStudy.industry}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Services</span>
                  <span className="text-slate-900 dark:text-white font-medium">Multiple</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Duration</span>
                  <span className="text-slate-900 dark:text-white font-medium">6 months</span>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="p-6 bg-blue-600 rounded-2xl text-white">
              <h3 className="font-bold text-xl mb-2">Want similar results?</h3>
              <p className="text-blue-100 mb-6">Let's discuss how we can help you achieve your growth objectives.</p>
              <Link 
                to="/contact"
                className="block w-full bg-white text-blue-600 text-center py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
              >
                Start Your Project
              </Link>
            </div>

            {/* Navigation */}
            <div className="flex gap-4">
              <Link 
                to="/case-studies"
                className="flex-1 flex items-center justify-center gap-2 p-4 bg-slate-100 dark:bg-slate-800 rounded-xl text-slate-700 dark:text-slate-300 font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                <ArrowLeft size={18} /> All Cases
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};