import React, { useState } from 'react';
import { 
  Star, 
  Quote, 
  CheckCircle, 
  Building2, 
  Sparkles, 
  ThumbsUp, 
  ShieldCheck, 
  Filter 
} from 'lucide-react';
import { CLIENT_TESTIMONIALS, INDUSTRIES_LIST } from '../data/consultancyData';
import { IndustryCategory } from '../types';

export const TestimonialsWall: React.FC = () => {
  const [selectedIndustry, setSelectedIndustry] = useState<IndustryCategory>('All');

  const filteredTestimonials = CLIENT_TESTIMONIALS.filter(t => 
    selectedIndustry === 'All' || t.industry === selectedIndustry
  );

  return (
    <section id="testimonials" className="py-20 bg-slate-900 text-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/80 border border-blue-800/80 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3">
            Client Voices & Endorsements
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            What C-Suite Executives & Founders Say About SME Consultancy
          </h2>
          <p className="mt-3 text-base text-slate-300">
            Read direct experiences from founders, operating officers, and enterprise directors who partnered with us for critical transformations.
          </p>
        </div>

        {/* Industry Filter Pills */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-10">
          {INDUSTRIES_LIST.map((ind) => (
            <button
              key={ind}
              onClick={() => setSelectedIndustry(ind)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                selectedIndustry === ind
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700'
              }`}
            >
              {ind}
            </button>
          ))}
        </div>

        {/* Testimonials Masonry / Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTestimonials.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl bg-gradient-to-b from-slate-800/90 to-slate-850 border border-slate-700 p-6 flex flex-col justify-between shadow-xl relative hover:border-slate-600 transition-all duration-200"
            >
              <div>
                {/* Top Row: Stars + Verified Badge */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/50">
                    <ShieldCheck className="w-3 h-3" />
                    Verified Client
                  </span>
                </div>

                {/* Highlight Metric Pill */}
                <div className="mb-4 inline-block">
                  <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-blue-950/80 text-blue-300 border border-blue-800/60">
                    ⚡ {item.highlightMetric}
                  </span>
                </div>

                {/* Quote Body */}
                <p className="text-sm text-slate-200 italic leading-relaxed mb-6 font-sans">
                  "{item.quote}"
                </p>
              </div>

              {/* Author & Company Footer */}
              <div className="pt-4 border-t border-slate-700/80 flex items-center gap-3">
                <img
                  src={item.avatarUrl}
                  alt={item.clientName}
                  className="w-11 h-11 rounded-full object-cover border-2 border-blue-500/30 flex-shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div className="min-w-0 flex-1">
                  <div className="font-bold text-white text-sm truncate">{item.clientName}</div>
                  <div className="text-xs text-slate-400 truncate">{item.clientTitle}</div>
                  <div className="text-[11px] text-blue-400 font-medium truncate mt-0.5">{item.companyName}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Guarantee Banner */}
        <div className="mt-14 p-6 rounded-2xl bg-gradient-to-r from-blue-950/50 via-slate-800 to-indigo-950/50 border border-slate-700 text-center max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-left space-y-1">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              100% Value-Backed Engagement Guarantee
            </h3>
            <p className="text-xs text-slate-300">
              If our initial strategic diagnostic fails to identify quantifiable upside worth at least 3x the advisory retainer, we refund your diagnostic fee in full.
            </p>
          </div>

          <a
            href="#booking-section"
            className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs whitespace-nowrap shadow-md transition-all flex-shrink-0"
          >
            Start Risk-Free Diagnostic
          </a>
        </div>
      </div>
    </section>
  );
};
