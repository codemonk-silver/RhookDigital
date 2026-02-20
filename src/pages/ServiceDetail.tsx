import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ArrowRight } from 'lucide-react';
import { useStore } from '../store/useStore';
import { SectionHeader } from '../components/SectionHeader';

export const ServiceDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { services } = useStore();
  const service = services.find((s) => s.id === id);

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-32">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Service Not Found</h2>
          <Link to="/services" className="text-blue-600 hover:underline">Back to Services</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 pt-32 pb-24">
      {/* Hero Banner */}
      <div className="bg-slate-900 py-20 mb-16">
        <div className="max-w-7xl mx-auto px-4">
          <Link to="/services" className="inline-flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition-colors">
            <ArrowLeft size={18} /> Back to Services
          </Link>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">{service.title}</h1>
          <p className="text-xl text-slate-300 max-w-3xl">{service.fullDescription}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-16">
            {/* Benefits */}
            <section>
              <h2 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white">Key Benefits</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {service.benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-4 bg-slate-50 dark:bg-slate-900 rounded-xl">
                    <CheckCircle2 className="text-blue-600 flex-shrink-0 mt-0.5" size={20} />
                    <span className="text-slate-700 dark:text-slate-300">{benefit}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Process */}
            <section>
              <h2 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white">Our Process</h2>
              <div className="space-y-6">
                {service.process.map((step) => (
                  <div key={step.step} className="flex gap-6">
                    <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold flex-shrink-0">
                      {step.step}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">{step.title}</h3>
                      <p className="text-slate-600 dark:text-slate-400">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Tools */}
            <div className="p-6 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
              <h3 className="font-bold text-slate-900 dark:text-white mb-4">Tools We Use</h3>
              <div className="flex flex-wrap gap-2">
                {service.tools.map((tool) => (
                  <span key={tool} className="px-3 py-1.5 bg-white dark:bg-slate-800 rounded-lg text-sm text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="p-6 bg-blue-600 rounded-2xl text-white">
              <h3 className="font-bold text-xl mb-2">Ready to get started?</h3>
              <p className="text-blue-100 mb-6">Let's discuss how {service.title} can drive growth for your business.</p>
              <Link 
                to="/contact"
                className="block w-full bg-white text-blue-600 text-center py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};