
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Globe2, BarChart, Users2, ShieldCheck } from 'lucide-react';
import { SERVICES, CAPABILITIES, INDUSTRIES } from '../constants';

const Home: React.FC = () => {
  const partners = [
    { name: 'Caterpillar', logo: 'https://logo.clearbit.com/caterpillar.com' },
    { name: 'DHL', logo: 'https://logo.clearbit.com/dhl.com' },
    { name: 'Maersk', logo: 'https://logo.clearbit.com/maersk.com' },
    { name: 'Siemens', logo: 'https://logo.clearbit.com/siemens.com' },
    { name: 'General Electric', logo: 'https://logo.clearbit.com/ge.com' },
    { name: 'Komatsu', logo: 'https://logo.clearbit.com/komatsu.com' },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-navy overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
            alt="Cargo Ship" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy to-transparent"></div>
        </div>
        
        <div className="relative w-full px-4 sm:px-6 lg:px-8 py-24 md:py-40">
          <div className="max-w-2xl text-white">
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-white">
              Global Procurement, <span className="text-amber-500">Sourcing</span> & Supply Chain Solutions
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed">
              Single-source procurement solutions for public and private sectors. We bridge the gap between complex demand and global supply excellence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/contact" 
                className="bg-amber-500 hover:bg-amber-600 text-navy dark:text-navy font-bold px-8 py-4 rounded-lg flex items-center justify-center transition-all"
              >
                Get in Touch <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link 
                to="/services" 
                className="bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold px-8 py-4 rounded-lg text-center transition-all"
              >
                Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white dark:bg-slate-950 border-b border-slate-100 dark:border-slate-800">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {CAPABILITIES.map((cap) => (
              <div key={cap.label} className="text-center group">
                <div className="text-3xl md:text-4xl font-bold text-navy dark:text-white mb-2 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                  {cap.label}
                </div>
                <div className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  {cap.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-16 bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Our Strategic Partners & Trusted Network</span>
          </div>
          <div className="flex justify-center">
            <img 
              src="/assets/image.png" 
              alt="Our Strategic Partners & Trusted Network" 
              className="w-3/4 h-auto max-h-64"
            />
          </div>
        </div>
      </section>

      {/* About Summary */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                className="rounded-2xl shadow-2xl relative z-10"
                alt="Corporate Meeting"
              />
              <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-amber-500 rounded-2xl -z-0 opacity-10"></div>
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-navy dark:text-white mt-4 mb-6">Your Partner in Global Procurement Excellence</h2>
              <p className="text-slate-600 dark:text-slate-300 text-lg mb-8 leading-relaxed">
                Founded in 2008, Capstone Corporation Limited has established itself as a premier procurement authority. We specialize in navigating complex global supply chains to deliver value, reduce risk, and enhance efficiency for our clients.
              </p>
              <ul className="space-y-4 mb-10">
                {['Direct access to 20,000+ global vendors', 'Multi-sector expertise in heavy industry and IT', 'Global logistics and end-to-end management'].map((item) => (
                  <li key={item} className="flex items-center text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-5 h-5 text-amber-500 mr-3" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/about" className="text-navy dark:text-white font-bold flex items-center hover:text-amber-600 dark:hover:text-amber-400 transition-colors">
                Learn more about our philosophy <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Cards */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-navy dark:text-white mb-4">Core Procurement Services</h2>
            <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-lg">
              Streamlined solutions designed to handle the complexities of modern global sourcing.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {SERVICES.map((service) => (
              <div key={service.id} className="p-10 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-all hover:-translate-y-1">
                <div className="text-amber-500 mb-6">{service.icon}</div>
                <h3 className="text-2xl font-bold text-navy dark:text-white mb-4">{service.title}</h3>
                <p className="text-slate-600 dark:text-slate-300 mb-8">{service.description}</p>
                <Link to="/services" className="inline-flex items-center text-navy dark:text-white font-bold group hover:text-amber-600 dark:hover:text-amber-400 transition-colors">
                  View Service Details <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-24 bg-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Industries We Serve</h2>
              <p className="text-slate-400 text-lg">
                Our multi-sector experience allows us to provide specialized procurement solutions across diverse global industries.
              </p>
            </div>
            <Link to="/industries" className="text-amber-500 font-bold border-b border-amber-500 pb-1 hover:text-amber-400 hover:border-amber-400 transition-all">
              View All Industries
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {INDUSTRIES.slice(0, 5).map((ind) => (
              <div key={ind.id} className="bg-slate-800/50 p-8 rounded-xl border border-slate-700 text-center hover:bg-slate-700 transition-colors">
                <div className="flex justify-center mb-4 text-amber-500">
                  {React.cloneElement(ind.icon as React.ReactElement, { size: 32 })}
                </div>
                <div className="font-semibold text-lg">{ind.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-amber-500 rounded-3xl p-12 md:p-20 flex flex-col md:flex-row items-center justify-between shadow-2xl overflow-hidden relative">
            <div className="relative z-10 max-w-xl text-navy dark:text-white">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">Ready to Optimize Your Procurement?</h2>
              <p className="text-lg mb-8 font-medium">
                Join hundreds of global organizations that trust Capstone for their critical sourcing needs.
              </p>
              <Link to="/contact" className="bg-navy text-white px-10 py-4 rounded-xl font-bold text-lg inline-flex items-center hover:bg-slate-800 transition-all">
                Contact an Expert <ArrowRight className="ml-2 w-6 h-6" />
              </Link>
            </div>
            <div className="absolute -right-20 -bottom-20 opacity-10">
              <Globe2 size={400} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
