import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, Share2, Target, Mail, Palette, BarChart3 } from 'lucide-react';
import { useStore } from '../store/useStore';
import { SectionHeader } from '../components/SectionHeader';

const iconMap: Record<string, React.ReactNode> = {
  'Search': <Search size={24} />,
  'Share2': <Share2 size={24} />,
  'Target': <Target size={24} />,
  'Mail': <Mail size={24} />,
  'Palette': <Palette size={24} />,
  'BarChart3': <BarChart3 size={24} />
};

export const ServicesPage: React.FC = () => {
  const { services } = useStore();

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 pt-32 pb-24 px-4">
      <div className="max-w-7xl mx-auto">
        <SectionHeader 
          eyebrow="Services"
          title="Marketing Solutions That Drive Growth"
          description="Comprehensive services designed to attract, engage, and convert your ideal customers."
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, idx) => (
            <Link 
              key={service.id}
              to={`/services/${service.id}`}
              className="group flex gap-6 p-8 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center text-blue-600 flex-shrink-0 group-hover:scale-110 transition-transform">
                {iconMap[service.icon] || <span className="text-2xl font-bold">{service.title[0]}</span>}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">
                    {service.title}
                  </h3>
                  <ArrowRight size={20} className="text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                </div>
                <p className="text-slate-600 dark:text-slate-400 mb-4">
                  {service.shortDescription}
                </p>
                <div className="flex flex-wrap gap-2">
                  {service.tools.slice(0, 3).map((tool) => (
                    <span key={tool} className="text-xs px-3 py-1 bg-white dark:bg-slate-800 rounded-full text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};