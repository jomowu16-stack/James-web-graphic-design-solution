
import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import AssessmentForm from './components/AssessmentForm';

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden px-4 sm:px-6 lg:px-8">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-600/30 blur-[120px] rounded-full animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-fuchsia-600/20 blur-[120px] rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300 text-xs font-medium mb-6 animate-bounce">
              <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
              <span>Available for new projects Q4 2024</span>
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-tight mb-8 tracking-tighter">
              Stop Losing Leads To <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-white to-fuchsia-400">Mediocre Design.</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-400 font-light mb-10 leading-relaxed max-w-2xl mx-auto">
              We transform struggling websites into high-conversion digital experiences. Start with a complimentary visual audit and see the gap in your current strategy.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <a href="#assessment" className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-2xl transition-all transform hover:scale-105 shadow-xl shadow-indigo-600/30 w-full sm:w-auto text-center">
                Start My Assessment
              </a>
              <a href="#portfolio" className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-bold rounded-2xl border border-white/10 transition-all w-full sm:w-auto text-center">
                View Recent Work
              </a>
            </div>
          </div>

          <div className="relative max-w-5xl mx-auto">
            <div className="glass-card rounded-2xl p-2 sm:p-4 animate-float">
              <img 
                src="https://picsum.photos/seed/design7/1600/900" 
                alt="Dashboard Design" 
                className="rounded-xl shadow-2xl w-full object-cover aspect-video"
              />
            </div>
            
            {/* Floating Accents */}
            <div className="absolute -bottom-6 -right-6 sm:-bottom-10 sm:-right-10 bg-indigo-600 p-4 sm:p-6 rounded-2xl shadow-2xl hidden md:block">
              <div className="text-xs font-bold text-indigo-200 uppercase tracking-widest mb-1">Conversion Lift</div>
              <div className="text-3xl font-black text-white">+142%</div>
            </div>
            <div className="absolute -top-6 -left-6 sm:-top-10 sm:-left-10 glass-card p-4 sm:p-6 rounded-2xl shadow-2xl hidden md:block border border-white/20">
              <div className="flex space-x-1 mb-2">
                {[1,2,3,4,5].map(i => <div key={i} className="w-4 h-1 bg-emerald-500 rounded-full"></div>)}
              </div>
              <div className="text-xs font-bold text-slate-300 uppercase tracking-widest">Optimized Assets</div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-12 bg-slate-900/50 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 overflow-hidden">
          <p className="text-center text-slate-500 text-sm font-bold uppercase tracking-[0.2em] mb-8">Trusted by industry leaders</p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-40 grayscale hover:grayscale-0 transition-all">
            <div className="text-3xl font-black text-white italic">AETHER</div>
            <div className="text-3xl font-black text-white italic">CYBERNE</div>
            <div className="text-3xl font-black text-white italic">QUANTUM</div>
            <div className="text-3xl font-black text-white italic">NEXUS</div>
            <div className="text-3xl font-black text-white italic">VORTEX</div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section id="services" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">We don't just "design." We engineer results.</h2>
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">High-Stakes Conversion Design</h4>
                    <p className="text-slate-400">Design focused on moving the needle. We use psychological triggers and eye-tracking patterns to guide users toward your goals.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-2xl bg-fuchsia-500/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-fuchsia-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" /></svg>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">Modular Design Systems</h4>
                    <p className="text-slate-400">Scale faster with robust design systems. No more inconsistent layouts or slow-loading custom pages.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-indigo-500/20 blur-2xl rounded-3xl"></div>
              <AssessmentForm />
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section id="portfolio" className="py-24 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">The Solution to Boring Brands.</h2>
            <p className="text-slate-400 max-w-2xl">A small selection of visual identities and digital interfaces we've crafted for high-growth startups.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1,2,3,4,5,6].map((i) => (
              <div key={i} className="group relative overflow-hidden rounded-2xl bg-slate-800 cursor-pointer">
                <img 
                  src={`https://picsum.photos/seed/p${i}/800/600`} 
                  alt={`Project ${i}`} 
                  className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60"></div>
                <div className="absolute bottom-0 left-0 p-6">
                  <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-2 block">Fintech • UI/UX</span>
                  <h4 className="text-xl font-bold text-white">Project Delta-V</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-sm italic">D</div>
                <span className="text-xl font-extrabold text-white">DesignAudit</span>
              </div>
              <p className="text-slate-500 text-sm max-w-xs">Crafting lasting visual solutions for the next generation of digital leaders.</p>
            </div>
            
            <div className="flex space-x-12">
              <div>
                <h5 className="text-white font-bold mb-4 uppercase text-xs tracking-widest">Connect</h5>
                <div className="flex space-x-6">
                  <a href="#" className="text-slate-400 hover:text-white transition-colors">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" /></svg>
                  </a>
                  <a href="#" className="text-slate-400 hover:text-white transition-colors">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-slate-800 text-center text-slate-600 text-sm">
            &copy; {new Date().getFullYear()} DesignAudit Studio. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
