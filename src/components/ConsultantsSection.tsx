import React from 'react';
import { 
  Award, 
  Briefcase, 
  Calendar, 
  CheckCircle2, 
  ChevronRight, 
  GraduationCap, 
  Sparkles 
} from 'lucide-react';
import { CONSULTANTS } from '../data/consultancyData';
import { Consultant } from '../types';

interface ConsultantsSectionProps {
  onSelectConsultant: (consultantName: string) => void;
}

export const ConsultantsSection: React.FC<ConsultantsSectionProps> = ({ onSelectConsultant }) => {
  return (
    <section id="consultants" className="py-20 bg-slate-950 text-slate-100 border-t border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950/80 border border-indigo-800/80 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-3">
            Practice Leadership
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Led Exclusively by Senior Industry Veterans
          </h2>
          <p className="mt-3 text-base text-slate-300">
            We never delegate client transformations to junior associates. Your engagement is directly architected and executed by former C-suite operators and senior partners.
          </p>
        </div>

        {/* Consultants Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CONSULTANTS.map((consultant) => (
            <div
              key={consultant.id}
              className="rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 p-6 flex flex-col justify-between shadow-xl transition-all duration-200 hover:-translate-y-1 group"
            >
              <div>
                {/* Photo & Status */}
                <div className="relative mb-5">
                  <img
                    src={consultant.avatar}
                    alt={consultant.name}
                    className="w-24 h-24 rounded-2xl object-cover border-2 border-slate-700 group-hover:border-blue-500 transition-colors shadow-md"
                    referrerPolicy="no-referrer"
                  />
                  {consultant.availableForDiagnostic && (
                    <span className="absolute -bottom-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-800/80 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Available
                    </span>
                  )}
                </div>

                {/* Name & Title */}
                <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
                  {consultant.name}
                </h3>
                <p className="text-xs font-semibold text-blue-400 mb-1">
                  {consultant.role}
                </p>
                <p className="text-xs text-slate-400 font-medium mb-3">
                  {consultant.practiceArea}
                </p>

                {/* Former Firms / Pedigree */}
                <div className="mb-4">
                  <div className="text-[10px] font-bold uppercase text-slate-400 mb-1.5 flex items-center gap-1">
                    <GraduationCap className="w-3.5 h-3.5 text-slate-400" />
                    Prior Pedigree & Roles
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {consultant.formerFirms.map((firm, fIdx) => (
                      <span
                        key={fIdx}
                        className="px-2 py-0.5 rounded bg-slate-800 text-[11px] font-mono-code text-slate-300 border border-slate-700"
                      >
                        {firm}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bio */}
                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  {consultant.bio}
                </p>
              </div>

              {/* Achievements & Book CTA */}
              <div className="pt-4 border-t border-slate-800/80 space-y-3">
                <div className="space-y-1">
                  {consultant.achievements.map((ach, aIdx) => (
                    <div key={aIdx} className="flex items-center gap-1.5 text-[11px] text-emerald-400">
                      <CheckCircle2 className="w-3 h-3 flex-shrink-0" />
                      <span className="truncate">{ach}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => onSelectConsultant(consultant.name)}
                  className="w-full py-2 px-3 rounded-lg bg-slate-800 hover:bg-blue-600 text-slate-200 hover:text-white text-xs font-semibold border border-slate-700 hover:border-blue-500 transition-all flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Request Session</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
