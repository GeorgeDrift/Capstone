
import React from 'react';
import { CAPABILITIES } from '../constants';
import { Globe2, ShieldCheck, Cpu, Zap, BarChart3, TrendingUp } from 'lucide-react';

const Capabilities: React.FC = () => {
  return (
    <div className="bg-white dark:bg-slate-950 min-h-screen">
      <section className="bg-slate-50 dark:bg-slate-900 py-24 border-b border-slate-200 dark:border-slate-700">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-6xl font-bold text-navy dark:text-white mb-8">What Sets Us Apart</h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
            We leverage technology, a vast vendor network, and deep industrial knowledge to deliver superior procurement outcomes.
          </p>
        </div>
      </section>

      {/* Metrics */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {CAPABILITIES.map((cap) => (
              <div key={cap.label} className="flex flex-col items-center text-center p-8 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
                <div className="text-4xl font-bold text-amber-600 dark:text-amber-400 mb-2">{cap.label}</div>
                <div className="text-xl font-bold text-navy dark:text-white mb-4">{cap.value}</div>
                <p className="text-slate-500 dark:text-slate-400 text-sm">{cap.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack / Capability Icons */}
      <section className="py-24 bg-navy text-white">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center text-white">Our Strategic Advantages</h2>
          <div className="grid md:grid-cols-3 gap-16">
            <div className="space-y-6">
              <div className="bg-amber-500 w-16 h-16 rounded-2xl flex items-center justify-center text-navy shadow-lg mb-8">
                <Globe2 size={32} />
              </div>
              <h3 className="text-2xl font-bold text-white">20,000+ Global Vendors</h3>
              <p className="text-slate-400 leading-relaxed">
                Direct access to vetted manufacturers and OEMs across five continents. We eliminate intermediaries to reduce costs and lead times.
              </p>
            </div>
            <div className="space-y-6">
              <div className="bg-amber-500 w-16 h-16 rounded-2xl flex items-center justify-center text-navy shadow-lg mb-8">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-2xl font-bold text-white">OEM & Manufacturer Access</h3>
              <p className="text-slate-400 leading-relaxed">
                Strategic relationships with Tier-1 manufacturers allow us to provide genuine parts and industrial components with full warranties.
              </p>
            </div>
            <div className="space-y-6">
              <div className="bg-amber-500 w-16 h-16 rounded-2xl flex items-center justify-center text-navy shadow-lg mb-8">
                <BarChart3 size={32} />
              </div>
              <h3 className="text-2xl font-bold text-white">Spend Analysis & Tech</h3>
              <p className="text-slate-400 leading-relaxed">
                We use proprietary data analytics to identify savings opportunities, optimize supplier mix, and track market pricing trends.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Infographic Section */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-50 dark:bg-slate-900 rounded-3xl p-12 md:p-20 border border-slate-200 dark:border-slate-700">
            <div className="flex flex-col lg:flex-row gap-16 items-center">
              <div className="flex-1 space-y-6">
                <h2 className="text-3xl font-bold text-navy dark:text-white">Turnkey Procurement Solutions</h2>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  Capstone doesn't just source; we manage the entire lifecycle from planning to delivery. Our turnkey service is designed for organizations that want to outsource procurement risk and management.
                </p>
                <div className="space-y-4">
                  {[
                    'Contract Management',
                    'Logistics & Customs Clearance',
                    'Quality Inspection (Third-Party)',
                    'Warehousing & Inventory Management'
                  ].map((item) => (
                    <div key={item} className="flex items-center space-x-3 text-navy dark:text-white font-semibold">
                      <TrendingUp className="text-amber-500 w-5 h-5" />
                      <span className="text-navy dark:text-white">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex-1 grid grid-cols-2 gap-4">
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
                  <Cpu className="text-amber-500 mb-4" />
                  <div className="font-bold text-navy dark:text-white">Tech Enabled</div>
                </div>
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
                  <Zap className="text-amber-500 mb-4" />
                  <div className="font-bold text-navy dark:text-white">High Efficiency</div>
                </div>
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
                  <ShieldCheck className="text-amber-500 mb-4" />
                  <div className="font-bold text-navy dark:text-white">Risk Managed</div>
                </div>
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
                  <Globe2 className="text-amber-500 mb-4" />
                  <div className="font-bold text-navy dark:text-white">Global Network</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Capabilities;
