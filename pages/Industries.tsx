
import React from 'react';
import { INDUSTRIES } from '../constants';
import { ArrowRight, ChevronRight } from 'lucide-react';

const Industries: React.FC = () => {
  return (
    <div className="bg-white dark:bg-slate-950 min-h-screen">
      <section className="bg-navy py-24 text-white">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-6xl font-bold mb-8">Industries We Serve</h1>
          <p className="text-xl text-slate-400 max-w-3xl leading-relaxed">
            Multi-sector expertise delivering tailored procurement solutions for the world's most demanding industries.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {INDUSTRIES.map((ind) => (
              <div key={ind.id} className="group flex flex-col bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-300">
                <div className="h-48 overflow-hidden bg-slate-100 dark:bg-slate-700 relative">
                  <img 
                    src={`https://picsum.photos/seed/${ind.id}/600/400`} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                    alt={ind.name} 
                  />
                  <div className="absolute inset-0 bg-navy/20"></div>
                  <div className="absolute top-6 left-6 bg-white dark:bg-slate-800 p-3 rounded-xl text-navy dark:text-white shadow-lg">
                    {React.cloneElement(ind.icon as React.ReactElement, { size: 24 })}
                  </div>
                </div>
                <div className="p-8 flex-1 flex flex-col">
                  <h3 className="text-2xl font-bold text-navy dark:text-white mb-4">{ind.name}</h3>
                  <div className="space-y-4 mb-8 flex-1">
                    <div>
                      <span className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-widest">Challenges</span>
                      <p className="text-slate-600 dark:text-slate-300 text-sm mt-1">High lead times, complex technical specs, and vendor reliability.</p>
                    </div>
                    <div>
                      <span className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-widest">Our Solution</span>
                      <p className="text-slate-600 dark:text-slate-300 text-sm mt-1">Aggregated sourcing from Tier-1 manufacturers with expedited logistics.</p>
                    </div>
                  </div>
                  <button className="flex items-center text-navy dark:text-white font-bold hover:text-amber-600 dark:hover:text-amber-400 transition-colors">
                    Learn Industry Solutions <ArrowRight className="ml-2 w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why multi-sector */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900">
        <div className="w-full px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold text-navy dark:text-white mb-8">Cross-Industry Synergies</h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
              Our presence in multiple industries allows us to identify cross-sector procurement trends and leverage shared supply chain infrastructure.
            </p>
            <ul className="space-y-4">
              {[
                'Economies of scale across diverse sectors',
                'Rapid cross-industry knowledge transfer',
                'Consolidated global logistics network',
                'Risk mitigation through sectoral diversification'
              ].map((item) => (
                <li key={item} className="flex items-center space-x-3 text-slate-700 dark:text-slate-300 font-medium text-slate-700 dark:text-slate-300">
                  <ChevronRight className="text-amber-500 w-5 h-5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
             <div className="aspect-square rounded-2xl bg-navy dark:bg-slate-800 flex items-center justify-center p-8 text-white text-center">
                <div>
                  <div className="text-3xl font-bold mb-2 text-white">15+</div>
                  <div className="text-xs uppercase tracking-widest text-slate-200 dark:text-slate-400">Sectors Covered</div>
                </div>
             </div>
             <img src="https://picsum.photos/seed/ind1/400/400" className="aspect-square rounded-2xl object-cover" alt="Industry" />
             <img src="https://picsum.photos/seed/ind2/400/400" className="aspect-square rounded-2xl object-cover" alt="Industry" />
             <div className="aspect-square rounded-2xl bg-amber-500 flex items-center justify-center p-8 text-navy dark:text-navy text-center">
                <div>
                  <div className="text-3xl font-bold mb-2">Global</div>
                  <div className="text-xs uppercase tracking-widest text-navy dark:text-navy/60">Execution Hubs</div>
                </div>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Industries;
