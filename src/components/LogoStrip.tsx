import React from 'react';

export const LogoStrip: React.FC = () => {
  const logos = [
    { name: 'TechFlow', color: 'bg-blue-500' },
    { name: 'Urban', color: 'bg-emerald-500' },
    { name: 'HealthFirst', color: 'bg-rose-500' },
    { name: 'GreenLeaf', color: 'bg-green-500' },
    { name: 'CloudNine', color: 'bg-purple-500' },
    { name: 'DataPro', color: 'bg-orange-500' }
  ];

  return (
    <div className="py-12 bg-slate-50 dark:bg-slate-800/50 border-y dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4">
        <p className="text-center text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-8">
          Trusted by industry leaders
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
          {logos.map((logo) => (
            <div 
              key={logo.name}
              className="flex items-center gap-2 opacity-60 hover:opacity-100 transition-opacity grayscale hover:grayscale-0"
            >
              <div className={`w-8 h-8 ${logo.color} rounded-lg flex items-center justify-center`}>
                <span className="text-white font-bold text-sm">{logo.name[0]}</span>
              </div>
              <span className="font-semibold text-slate-700 dark:text-slate-300">{logo.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};