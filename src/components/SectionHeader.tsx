import React from 'react';

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  centered?: boolean;
  dark?: boolean;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ 
  eyebrow, 
  title, 
  description, 
  centered = true,
  dark = false 
}) => (
  <div className={`mb-16 ${centered ? 'text-center' : ''}`}>
    {eyebrow && (
      <span className={`text-sm font-semibold uppercase tracking-widest ${
        dark ? 'text-blue-400' : 'text-blue-600'
      }`}>
        {eyebrow}
      </span>
    )}
    <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-4 ${
      dark ? 'text-white' : 'text-slate-900 dark:text-white'
    }`}>
      {title}
    </h2>
    {description && (
      <p className={`text-lg max-w-2xl ${centered ? 'mx-auto' : ''} ${
        dark ? 'text-slate-300' : 'text-slate-600 dark:text-slate-400'
      }`}>
        {description}
      </p>
    )}
  </div>
);