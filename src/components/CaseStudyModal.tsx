import React from 'react';
import { 
  X, 
  CheckCircle2, 
  TrendingUp, 
  Clock, 
  UserCheck, 
  Calendar, 
  Share2, 
  ArrowRight,
  ShieldCheck,
  Building2,
  Tag
} from 'lucide-react';
import { CaseStudy } from '../types';

interface CaseStudyModalProps {
  caseStudy: CaseStudy | null;
  onClose: () => void;
  onBookConsultation: (serviceId?: string) => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ 
  caseStudy, 
  onClose, 
  onBookConsultation 
}) => {
  if (!caseStudy) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-4xl bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl text-slate-100 overflow-hidden my-8"
        role="dialog"
        aria-modal="true"
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/90 sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-md text-[11px] font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30 uppercase tracking-wider">
              {caseStudy.clientIndustry}
            </span>
            <span className="text-xs text-slate-400 font-medium">
              Client Impact Study
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-8 max-h-[80vh] overflow-y-auto">
          {/* Title and Client Overview */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
              {caseStudy.title}
            </h2>
            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-400 mt-3 pb-4 border-b border-slate-800">
              <span className="flex items-center gap-1.5 text-slate-200 font-semibold">
                <Building2 className="w-4 h-4 text-blue-400" />
                {caseStudy.client}
              </span>
              <span>•</span>
              <span>{caseStudy.clientScale}</span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                {caseStudy.duration}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1 text-slate-300">
                <UserCheck className="w-3.5 h-3.5 text-indigo-400" />
                Lead: {caseStudy.leadConsultant}
              </span>
            </div>
          </div>

          {/* Quantified Metrics Highlight Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {caseStudy.metrics.map((metric, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-800/80 border border-slate-700/80">
                <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-300">
                    {metric.value}
                  </span>
                </div>
                <div className="text-xs font-bold text-slate-300 mt-1">{metric.label}</div>
                {metric.subtext && (
                  <div className="text-[11px] text-slate-400 mt-0.5">{metric.subtext}</div>
                )}
              </div>
            ))}
          </div>

          {/* The Challenge */}
          <div className="p-5 rounded-xl bg-red-950/20 border border-red-900/30">
            <h3 className="text-xs font-bold uppercase tracking-wider text-red-400 mb-2">
              The Strategic Challenge & Bottleneck
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              {caseStudy.challenge}
            </p>
          </div>

          {/* Our Strategy & Interventions */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-blue-400">
              The Strategic Intervention Roadmap
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {caseStudy.strategy.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-3 rounded-lg bg-slate-800/60 border border-slate-700/60 text-xs sm:text-sm text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Execution Narrative */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-400">
              Execution & Deployment Details
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed bg-slate-800/40 p-4 rounded-xl border border-slate-700/40">
              {caseStudy.executionDetails}
            </p>
          </div>

          {/* Key Deliverables */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Deliverables & Toolkits Transferred
            </h3>
            <div className="flex flex-wrap gap-2">
              {caseStudy.deliverables.map((del, idx) => (
                <span key={idx} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 text-xs border border-slate-700 font-medium">
                  <Tag className="w-3 h-3 text-blue-400" />
                  {del}
                </span>
              ))}
            </div>
          </div>

          {/* Verified Executive Testimonial Quote */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-950/40 via-indigo-950/40 to-slate-900 border border-blue-800/50 relative">
            <div className="flex items-start gap-4">
              <img 
                src={caseStudy.testimonial.avatar} 
                alt={caseStudy.testimonial.author} 
                className="w-14 h-14 rounded-full object-cover border-2 border-blue-500/40 flex-shrink-0"
                referrerPolicy="no-referrer"
              />
              <div className="space-y-2">
                <p className="italic text-slate-200 text-sm sm:text-base leading-relaxed">
                  "{caseStudy.testimonial.quote}"
                </p>
                <div>
                  <div className="font-bold text-white text-sm">{caseStudy.testimonial.author}</div>
                  <div className="text-xs text-blue-400">{caseStudy.testimonial.role} — {caseStudy.client}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-6 py-4 bg-slate-900 border-t border-slate-800">
          <div className="text-xs text-slate-400">
            Facing similar challenges in <span className="text-white font-semibold">{caseStudy.clientIndustry}</span>?
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="w-1/2 sm:w-auto px-4 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700 transition-colors"
            >
              Close
            </button>
            <button
              onClick={() => {
                onClose();
                onBookConsultation();
              }}
              className="w-1/2 sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md shadow-blue-600/30 transition-all hover:scale-105"
            >
              <span>Schedule Diagnostic</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
