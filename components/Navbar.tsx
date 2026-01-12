
import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-xl italic">D</div>
            <span className="text-2xl font-extrabold tracking-tight text-white hidden sm:block">DesignAudit</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-300">
            <a href="#services" className="hover:text-indigo-400 transition-colors">Services</a>
            <a href="#portfolio" className="hover:text-indigo-400 transition-colors">Work</a>
            <a href="#about" className="hover:text-indigo-400 transition-colors">About</a>
            <a href="#assessment" className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-indigo-500/20">
              Free Assessment
            </a>
          </div>

          <div className="md:hidden">
            <button className="text-slate-300 p-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
