import React, { useState } from 'react';
import { AssessmentData, AnalysisResult } from '../types';
import { generateQuickInsight } from '../services/geminiService';

const FORMSPREE_URL = 'https://formspree.io/f/xgooeorq';

const AssessmentForm: React.FC = () => {
  const [formData, setFormData] = useState<AssessmentData>({
    url: '',
    email: '',
    focusArea: 'ui-ux'
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Parallel execution: AI analysis + Lead capture
      const [insight] = await Promise.all([
        generateQuickInsight(formData),
        fetch(FORMSPREE_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({
            ...formData,
            message: `New visual audit requested for ${formData.url}`
          })
        }),
        new Promise(resolve => setTimeout(resolve, 2500)) // Perceptual delay for "analysis"
      ]);

      setResult(insight);
    } catch (error) {
      console.error("Submission failed:", error);
    } finally {
      setLoading(false);
    }
  };

  if (result) {
    return (
      <div className="w-full glass rounded-3xl p-8 sm:p-10 border-indigo-500/20 shadow-2xl animate-in fade-in zoom-in duration-500">
        <div className="text-center mb-10">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-bold uppercase tracking-widest mb-4 border border-emerald-500/20">
            Analysis Live
          </div>
          <h2 className="text-3xl font-extrabold text-white mb-2">Preliminary Results</h2>
          <p className="text-slate-400 text-sm">Our AI has scanned your landing page for friction points.</p>
        </div>

        <div className="flex flex-col items-center mb-10">
          <div className="relative w-32 h-32 mb-4">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="6" fill="transparent" className="text-slate-800" />
              <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="6" fill="transparent" 
                strokeDasharray={364}
                strokeDashoffset={364 * (1 - result.score / 100)}
                className="text-indigo-500 transition-all duration-1000" 
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-black text-white">{result.score}</span>
              <span className="text-[10px] uppercase font-bold text-slate-500">Score</span>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="p-5 rounded-2xl bg-indigo-500/5 border border-indigo-500/10">
            <h4 className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-2">Strategic Insight</h4>
            <p className="text-slate-300 text-sm leading-relaxed italic">"{result.insight}"</p>
          </div>
          
          <div className="space-y-3">
            <h4 className="text-[10px] font-black text-white uppercase tracking-widest">Recommended Actions</h4>
            {result.topActionItems.map((item, i) => (
              <div key={i} className="flex items-center space-x-3 text-slate-400 text-sm group">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 group-hover:scale-150 transition-transform"></span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-slate-800 text-center">
          <p className="text-slate-400 text-xs mb-6">A designer will reach out to <strong>{formData.email}</strong> with a detailed PDF report shortly.</p>
          <button 
            onClick={() => setResult(null)}
            className="text-indigo-400 hover:text-indigo-300 text-xs font-bold transition-colors uppercase tracking-widest"
          >
            Submit Another Audit
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full glass rounded-3xl p-8 sm:p-12 border-white/5 shadow-2xl relative overflow-hidden">
      <div className="absolute -top-12 -right-12 w-48 h-48 bg-indigo-600/10 blur-[80px] rounded-full"></div>
      
      <div className="relative">
        <h3 className="text-2xl font-extrabold text-white mb-3">Free Visual Audit</h3>
        <p className="text-slate-400 text-sm mb-8">Enter your URL to receive an AI design assessment and start your conversion journey.</p>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Website URL</label>
            <input 
              type="url" 
              required
              placeholder="https://company.com"
              className="w-full px-5 py-4 bg-slate-900/50 border border-slate-800 rounded-2xl focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none text-white transition-all placeholder:text-slate-700"
              value={formData.url}
              onChange={(e) => setFormData({...formData, url: e.target.value})}
            />
          </div>
          
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Work Email</label>
            <input 
              type="email" 
              required
              placeholder="you@company.com"
              className="w-full px-5 py-4 bg-slate-900/50 border border-slate-800 rounded-2xl focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none text-white transition-all placeholder:text-slate-700"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Focus Area</label>
            <select 
              className="w-full px-5 py-4 bg-slate-900/50 border border-slate-800 rounded-2xl focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none text-white appearance-none cursor-pointer"
              value={formData.focusArea}
              onChange={(e) => setFormData({...formData, focusArea: e.target.value as any})}
            >
              <option value="ui-ux">General UI/UX Clarity</option>
              <option value="branding">Brand Identity</option>
              <option value="conversions">Conversion Architecture</option>
              <option value="mobile">Mobile Experience</option>
            </select>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-900/50 text-white font-extrabold rounded-2xl shadow-xl shadow-indigo-600/20 transition-all transform hover:scale-[1.02] active:scale-95 flex items-center justify-center space-x-3 overflow-hidden"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span className="animate-pulse">Analyzing...</span>
              </>
            ) : (
              <span>Generate My Audit</span>
            )}
          </button>
        </form>
        <p className="text-[9px] text-slate-600 mt-6 text-center font-bold tracking-[0.2em] uppercase">No Credit Card Required • Lead Response in 24h</p>
      </div>
    </div>
  );
};

export default AssessmentForm;