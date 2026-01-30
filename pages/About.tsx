
import React from 'react';
import { Shield, Target, Award, Users, Globe, Handshake } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="bg-white dark:bg-slate-950">
      {/* Hero */}
      <section className="bg-slate-50 dark:bg-slate-900 py-20">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold text-navy dark:text-white mb-6">Building the Future of Global Sourcing</h1>
            <p className="text-xl text-slate-600 dark:text-slate-300 leading-relaxed">
              Capstone Corporation Limited is more than a procurement service provider—we are a strategic partner committed to transparency, expertise, and global excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="w-full px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-16">
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-navy dark:text-white mb-6">Who We Are</h2>
              <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed">
                Founded in 2008, Capstone was born from a vision to simplify the often-opaque world of global procurement. We saw a need for a partner that could offer not just supply, but insight, integrity, and absolute reliability.
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-navy dark:text-white mb-6">Our History</h2>
              <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed">
                Over the last 15 years, we have grown from a boutique sourcing agent into a global powerhouse with access to over 20,000 vendors. We have successfully completed complex turnkey projects for governments, NGOs, and Fortune 500 industrials.
              </p>
            </div>
          </div>
          <div className="bg-navy rounded-3xl p-12 text-white flex flex-col justify-center relative overflow-hidden">
            <div className="relative z-10 italic text-2xl mb-8 font-light leading-relaxed">
              "Our philosophy is simple: bridge the gap between complex client needs and global supply opportunities with unwavering integrity and technical precision."
            </div>
            <div className="relative z-10 flex items-center space-x-4">
              <div className="w-12 h-1 bg-amber-500"></div>
              <span className="font-bold tracking-widest uppercase">Capstone Vision</span>
            </div>
            <Globe className="absolute -right-20 -bottom-20 text-white/5" size={400} />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy dark:text-white">Our Core Values</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { icon: <Shield />, title: 'Trust & Transparency', desc: 'Open communication and ethical sourcing in every transaction.' },
              { icon: <Target />, title: 'Technical Expertise', desc: 'In-depth product knowledge across diverse industrial sectors.' },
              { icon: <Handshake />, title: 'Client Partnership', desc: 'We act as an extension of your own procurement team.' },
              { icon: <Globe />, title: 'Global Thinking', desc: 'Global sourcing strategy with localized delivery expertise.' },
              { icon: <Award />, title: 'Quality Assurance', desc: 'Strict multi-stage inspection and vendor verification protocols.' },
              { icon: <Users />, title: 'Diversity & Inclusion', desc: 'Promoting a diverse supply chain and fair vendor relations.' },
            ].map((v) => (
              <div key={v.title} className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow">
                <div className="text-amber-500 mb-6">{React.cloneElement(v.icon as React.ReactElement, { size: 32 })}</div>
                <h3 className="text-xl font-bold text-navy dark:text-white mb-3">{v.title}</h3>
                <p className="text-slate-600 dark:text-slate-300">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy dark:text-white mb-4">Trusted by Global Organizations</h2>
            <p className="text-lg text-slate-600 dark:text-slate-300">We have had the privilege of working with leading organizations across sectors</p>
          </div>
          <div className="bg-slate-50 dark:bg-slate-900 rounded-3xl p-12 md:p-16 flex justify-center">
            <img 
              src="/assets/image.png" 
              alt="Our Clients and Partners" 
              className="w-4/5 h-auto"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
