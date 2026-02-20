import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Twitter, Instagram, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Services: ['SEO Optimization', 'Social Media', 'Paid Ads', 'Email Marketing', 'Branding', 'Analytics'],
    Company: ['About Us', 'Case Studies', 'Careers', 'Blog', 'Press'],
    Resources: ['Guides', 'Webinars', 'Templates', 'Tools', 'API']
  };

  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">N</span>
              </div>
              <span className="text-xl font-bold">Nexus<span className="text-blue-400">Digital</span></span>
            </div>
            <p className="text-slate-400 mb-6 max-w-sm">
              Data-driven marketing strategies that scale brands and deliver measurable results.
            </p>
            <div className="space-y-3">
              <a href="mailto:hello@nexusdigital.com" className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors">
                <Mail size={18} /> hello@nexusdigital.com
              </a>
              <a href="tel:+1234567890" className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors">
                <Phone size={18} /> +1 (234) 567-890
              </a>
              <p className="flex items-center gap-3 text-slate-400">
                <MapPin size={18} /> San Francisco, CA
              </p>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-slate-400 hover:text-white transition-colors text-sm flex items-center gap-1 group">
                      {link}
                      <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            © {currentYear} Nexus Digital. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-slate-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors"><Twitter size={20} /></a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors"><Instagram size={20} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};