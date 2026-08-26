import React, { useState } from 'react';
import { 
  Building2, 
  ArrowUpRight, 
  Clock, 
  Search, 
  Filter, 
  Sparkles,
  TrendingUp,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { CASE_STUDIES, INDUSTRIES_LIST } from '../data/consultancyData';
import { CaseStudy, IndustryCategory } from '../types';

interface CaseStudiesSectionProps {
  onSelectCaseStudy: (study: CaseStudy) => void;
  onBookConsultation: () => void;
}

export const CaseStudiesSection: React.FC<CaseStudiesSectionProps> = ({ 
  onSelectCaseStudy,
  onBookConsultation 
}) => {
  const [selectedIndustry, setSelectedIndustry] = useState<IndustryCategory>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredStudies = CASE_STUDIES.filter((study) => {
    const matchesIndustry = selectedIndustry === 'All' || study.clientIndustry === selectedIndustry;
    const matchesQuery = searchQuery.trim() === '' || 
      study.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      study.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
      study.challenge.toLowerCase().includes(searchQuery.toLowerCase()) ||
      study.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesIndustry && matchesQuery;
  });

  return (
    <section id="case-studies" className="py-20 bg-slate-950 text-slate-100 border-t border-b border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-800/80 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-3">
              Proven Track Record
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Past Client Experiences & Tangible Outcomes
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Explore how we have engineered monumental turnarounds, pricing breakthroughs, and architectural modernizations across diverse industries.
            </p>
          </div>

          {/* Quick Metrics Badge */}
          <div className="hidden lg:flex items-center gap-6 p-4 rounded-xl bg-slate-900 border border-slate-800 flex-shrink-0">
            <div>
              <div className="text-2xl font-extrabold text-white">$420M+</div>
              <div className="text-xs text-slate-400">Total Client Value Added</div>
            </div>
            <div className="h-8 w-px bg-slate-800" />
            <div>
              <div className="text-2xl font-extrabold text-emerald-400">100%</div>
              <div className="text-xs text-slate-400">Verified Client Case Studies</div>
            </div>
          </div>
        </div>

        {/* Filters & Search Controls */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-8">
          {/* Industry Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
            {INDUSTRIES_LIST.map((industry) => {
              const isSelected = selectedIndustry === industry;
              return (
                <button
                  key={industry}
                  onClick={() => setSelectedIndustry(industry)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-150 ${
                    isSelected
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30 scale-[1.02]'
                      : 'bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800'
                  }`}
                >
                  {industry}
                </button>
              );
            })}
          </div>

          {/* Search Box */}
          <div className="relative min-w-[260px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by topic, e.g. 'Pricing', 'Supply Chain'..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs rounded-xl bg-slate-900 border border-slate-800 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Case Studies Grid */}
        {filteredStudies.length === 0 ? (
          <div className="text-center py-16 bg-slate-900/50 rounded-2xl border border-slate-800">
            <p className="text-slate-400 text-sm">No client case studies found matching your filter criteria.</p>
            <button
              onClick={() => {
                setSelectedIndustry('All');
                setSearchQuery('');
              }}
              className="mt-3 text-xs text-blue-400 hover:underline font-semibold"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStudies.map((study) => (
              <div
                key={study.id}
                className="rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-950/30 group"
              >
                <div>
                  {/* Top Metadata */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-1 rounded-md text-[11px] font-bold bg-slate-800 text-blue-300 border border-slate-700/80 uppercase tracking-wider">
                      {study.clientIndustry}
                    </span>
                    <span className="text-[11px] text-slate-400 font-mono-code">
                      {study.duration}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors leading-snug mb-2">
                    {study.title}
                  </h3>

                  {/* Client name */}
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-4">
                    <Building2 className="w-3.5 h-3.5 text-slate-400" />
                    <span>{study.client}</span>
                  </div>

                  {/* Metrics Snapshot Badge Row */}
                  <div className="grid grid-cols-2 gap-2.5 mb-5">
                    {study.metrics.slice(0, 2).map((m, idx) => (
                      <div key={idx} className="p-2.5 rounded-lg bg-slate-800/60 border border-slate-700/50">
                        <div className="text-lg font-extrabold text-emerald-400 tracking-tight">
                          {m.value}
                        </div>
                        <div className="text-[11px] font-medium text-slate-300">{m.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Testimonial Excerpt */}
                  <div className="p-3.5 rounded-xl bg-slate-800/40 border border-slate-700/40 mb-5">
                    <p className="text-xs italic text-slate-300 line-clamp-3 mb-3">
                      "{study.testimonial.quote}"
                    </p>
                    <div className="flex items-center gap-2.5">
                      <img 
                        src={study.testimonial.avatar} 
                        alt={study.testimonial.author} 
                        className="w-7 h-7 rounded-full object-cover border border-blue-400/40 flex-shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <div className="text-[11px] truncate">
                        <div className="font-bold text-white truncate">{study.testimonial.author}</div>
                        <div className="text-slate-400 truncate">{study.testimonial.role}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Action Footers */}
                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-3">
                  <button
                    onClick={() => onSelectCaseStudy(study)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    <span>Read Full Impact Story</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={onBookConsultation}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 transition-colors"
                  >
                    Consult on this
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
