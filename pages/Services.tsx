
import React from 'react';
import { SERVICES } from '../constants';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const Services: React.FC = () => {
  // Mapping service IDs to high-quality professional images
  const serviceImages: Record<string, string> = {
    'procurement-sourcing': 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=80',
    'psp': 'https://images.unsplash.com/photo-1454165833767-131438967468?auto=format&fit=crop&w=1200&q=80',
    'logistics': 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80'
  };

  return (
    <div className="bg-white dark:bg-slate-950">
      <section className="bg-navy py-24 text-white">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Core Offerings</h1>
          <p className="text-xl text-slate-300 max-w-3xl">
            We provide specialized procurement services tailored to meet the exacting standards of industrial and corporate clients worldwide.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="w-full px-4 sm:px-6 lg:px-8 space-y-32">
          {SERVICES.map((service, index) => (
            <div key={service.id} className={`flex flex-col md:flex-row items-center gap-16 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
              <div className="flex-1">
                <div className="bg-slate-100 dark:bg-slate-800 p-8 rounded-3xl inline-block text-navy dark:text-white mb-8">
                  {React.cloneElement(service.icon as React.ReactElement, { size: 48 })}
                </div>
                <h2 className="text-3xl md:text-5xl font-bold text-navy dark:text-white mb-6">{service.title}</h2>
                <p className="text-lg text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
                  {service.description} Our approach focuses on data-driven decision making and strategic vendor relationship management.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-center space-x-3 text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="text-amber-500 w-5 h-5" />
                      <span className="font-semibold text-slate-700 dark:text-slate-300">{feature}</span>
                    </div>
                  ))}
                </div>
                <button className="bg-navy text-white px-8 py-4 rounded-xl font-bold flex items-center hover:bg-slate-800 dark:hover:bg-slate-700 transition-all">
                  Inquire for Details <ArrowRight className="ml-2 w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 w-full">
                <img 
                  src={serviceImages[service.id] || `https://picsum.photos/seed/${service.id}/800/600`} 
                  className="rounded-3xl shadow-2xl object-cover aspect-video w-full transition-transform duration-700 hover:scale-105"
                  alt={service.title}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* End-to-End Flow */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900">
        <div className="w-full px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-navy dark:text-white mb-16">The Capstone End-to-End Process</h2>
          <div className="grid md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-slate-200 dark:bg-slate-700 -z-0"></div>
            {[
              { step: '01', title: 'Consultation', desc: 'Understanding your specific procurement challenges.' },
              { step: '02', title: 'Strategic Sourcing', desc: 'Aggregating quotes from our 20k+ vendor network.' },
              { step: '03', title: 'Quality Control', desc: 'Strict validation and manufacturer audit processes.' },
              { step: '04', title: 'Global Delivery', desc: 'Optimized freight handling to your doorstep.' },
            ].map((item) => (
              <div key={item.step} className="bg-white dark:bg-slate-800 p-8 rounded-2xl relative z-10 border border-slate-100 dark:border-slate-700 shadow-sm transition-all hover:shadow-md hover:-translate-y-1">
                <div className="w-12 h-12 bg-amber-500 text-navy dark:text-navy font-bold rounded-full flex items-center justify-center mx-auto mb-6">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-navy dark:text-white mb-3">{item.title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
