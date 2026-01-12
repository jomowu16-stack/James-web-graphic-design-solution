
import React, { useState } from 'react';
import { AssessmentData, AnalysisResult } from '../types';
import { generateQuickInsight } from '../services/geminiService';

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
      // Execute AI insight generation and Formspree submission in parallel
      const [insight] = await Promise.all([
        generateQuickInsight(formData),
        // Formspree submission with the updated endpoint
        fetch('https://formspree.io/f/xgooeorq', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            url: formData.url,
            email: formData.email,
            focus_area: formData.focusArea,
            message: `New Audit Request for ${formData.url}. Focus: ${formData.focusArea}`
          })
        }),
        // Ensure at least a 2-second delay for perceived value of the "audit"
        new Promise(resolve => setTimeout(resolve, 2000))
      ]);

      setResult(insight);
    } catch (error) {
      console.error("Submission error:", error);
      // Even if Formspree fails, we still want to show the AI result if it succeeded
    } finally {
      setLoading(false);
    }
  };

  if (result) {
    return (
      <div id="assessment" className="max-w-2xl mx-auto p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl transition-all duration-500">
        <div className="text-center mb-8">
          <div className="inline-block px-4 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-4">
            Analysis Complete
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">Your Preliminary Audit</h2>
          <p className="text-slate-400">We've generated an AI-powered sneak peek while our humans prepare the full report.</p>
        </div>

        <div className="flex items-center justify-center mb-8">
          <div className="relative">
            <svg className="w-32 h-32 transform -rotate-90">
              <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-slate-800" />
              <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" 
                strokeDasharray={364.4}
                strokeDashoffset={364.4 * (1 - result.score / 100)}
                className="text-indigo-500 transition-all duration-1000 ease-out" 
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center text-3xl font-black text-white">
              {result.score}%
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700">
            <h4 className="text-sm font-bold text-indigo-400 mb-1 uppercase">Instant Insight</h4>
            <p className="text-slate-300 italic">"{result.insight}"</p>
          </div>
          
          <div>
            <h4 className="text-sm font-bold text-white mb-3 uppercase tracking-wider">Top 3 Priority Improvements:</h4>
            <ul className="space-y-3">
              {result.topActionItems.map((item, idx) => (
                <li key={idx} className="flex items-start space-x-3 text-slate-300">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-xs font-bold">{idx + 1}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-slate-800 text-center">
          <p className="text-slate-400 text-sm mb-4">Our design leads will contact you at <strong>{formData.email}</strong> with a detailed 20-page visual strategy within 24 hours.</p>
          <button onClick={() => setResult(null)} className="text-indigo-400 hover:text-indigo-300 text-sm font-semibold transition-colors">
            Analyze another site
          </button>
        </div>
      </div>
    );
  }

  return (
    <div id="assessment" className="max-w-xl mx-auto p-8 sm:p-12 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/10 blur-3xl -mr-16 -mt-16 rounded-full"></div>
      
      <div className="relative">
        <h2 className="text-3xl font-bold text-white mb-4 text-center">Ready for a Landing Page that Actually Sells?</h2>
        <p className="text-slate-400 text-center mb-8">Stop guessing. Get a professional visual assessment and a data-backed roadmap to design excellence.</p>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Website URL</label>
            <input 
              type="url" 
              name="url"
              required
              placeholder="https://yourwebsite.com"
              className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none text-white transition-all"
              value={formData.url}
              onChange={(e) => setFormData({...formData, url: e.target.value})}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Business Email</label>
            <input 
              type="email" 
              name="email"
              required
              placeholder="name@company.com"
              className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none text-white transition-all"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Primary Concern</label>
            <select 
              name="focus_area"
              className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none text-white appearance-none cursor-pointer"
              value={formData.focusArea}
              onChange={(e) => setFormData({...formData, focusArea: e.target.value as any})}
            >
              <option value="ui-ux">General UI/UX Feel</option>
              <option value="branding">Brand Consistency</option>
              <option value="conversions">Conversion Rates</option>
              <option value="mobile">Mobile Experience</option>
            </select>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 text-white font-bold rounded-xl shadow-lg shadow-indigo-500/20 transition-all transform hover:scale-[1.02] active:scale-95 flex items-center justify-center space-x-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Analyzing your site...</span>
              </>
            ) : (
              <span>Get My Free Assessment</span>
            )}
          </button>
        </form>
        <p className="text-slate-500 text-[10px] mt-4 text-center uppercase tracking-widest font-bold">100% Free • No Credit Card • 24h Turnaround</p>
      </div>
    </div>
  );
};

export default AssessmentForm;
