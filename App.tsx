import React from 'react';
import Navbar from './components/Navbar';
import AssessmentForm from './components/AssessmentForm';

const App: React.FC = () => {
  return (
    <div className="min-h-screen selection:bg-indigo-500/40">
      <Navbar />
      
      {/* Hero */}
      <section className="relative pt-40 pb-24 lg:pt-56 lg:pb-40 overflow-hidden px-6">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10">
          <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] bg-indigo-600/20 blur-[140px] rounded-full animate-pulse"></div>
          <div className="absolute bottom-0 right-[-10%] w-[600px] h-[600px] bg-fuchsia-600/10 blur-[160px] rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-7 text-left">
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-slate-400 text-[11px] font-bold uppercase tracking-widest mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 shadow-[0_0_10px_#6366f1]"></span>
              <span>Accepting New Clients • 2 Slots Left</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black text-white leading-[1.05] mb-8 tracking-tighter">
              We Design <br />
              <span className="gradient-text">Experiences</span> <br />
              That Convert.
            </h1>
            <p className="text-lg md:text-xl text-slate-400 font-medium mb-12 leading-relaxed max-w-xl">
              Mediocre design is the silent killer of growth. We craft premium visual identities and interfaces that turn passive visitors into loyal customers.
            </p>
            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-8">
              <a href="#assessment" className="px-10 py-5 bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold rounded-2xl transition-all transform hover:scale-105 shadow-2xl shadow-indigo-600/30 w-full sm:w-auto text-center tracking-tight">
                Get Your Free Audit
              </a>
              <div className="flex -space-x-3">
                {[1,2,3,4].map(i => (
                  <img key={i} src={`https://i.pravatar.cc/100?img=${i+10}`} className="w-10 h-10 rounded-full border-2 border-[#020617]" alt="client" />
                ))}
                <div className="flex flex-col ml-6 justify-center">
                  <div className="flex text-yellow-500 text-xs">★★★★★</div>
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">50+ Projects Shipped</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="absolute -inset-1 bg-gradient-to-tr from-indigo-500 to-fuchsia-500 rounded-[2.5rem] blur opacity-20"></div>
            <AssessmentForm />
          </div>
        </div>
      </section>

      {/* Stats/Logo Cloud */}
      <section className="py-20 bg-slate-900/20 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Avg. CR Lift', val: '42%' },
              { label: 'Projects', val: '180+' },
              { label: 'Industry Awards', val: '12' },
              { label: 'Retention', val: '98%' }
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl font-black text-white mb-1">{stat.val}</div>
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="services" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">Built For Performance.</h2>
            <p className="text-slate-400 max-w-xl mx-auto">We don't just make things look pretty. We apply behavioral science and data-backed design patterns to every pixel.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'UX Strategy', desc: 'Mapping user journeys that minimize friction and maximize delight.', color: 'text-indigo-400' },
              { title: 'Brand Design', desc: 'Crafting unique visual languages that command authority in your niche.', color: 'text-fuchsia-400' },
              { title: 'SaaS UI', desc: 'High-density dashboards and landing pages engineered for scale.', color: 'text-emerald-400' }
            ].map((s, i) => (
              <div key={i} className="glass p-10 rounded-[2rem] hover:border-white/20 transition-all group">
                <div className={`text-xs font-black uppercase tracking-widest mb-4 ${s.color}`}>0{i+1} / Service</div>
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:translate-x-2 transition-transform">{s.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="py-24 border-t border-white/5 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-3 mb-8 md:mb-0">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center font-black text-lg italic text-white shadow-lg shadow-indigo-600/20">D</div>
            <span className="text-xl font-black text-white tracking-tighter">DesignAudit</span>
          </div>
          <div className="flex space-x-12 text-[11px] font-bold text-slate-500 uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">Dribbble</a>
          </div>
          <div className="mt-8 md:mt-0 text-slate-600 text-[10px] font-medium tracking-wider">
            &copy; {new Date().getFullYear()} DESIGNAUDIT STUDIO. ALL RIGHTS RESERVED.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;