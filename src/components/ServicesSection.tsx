import React, { useState } from 'react';
import { 
  TrendingUp, 
  Cpu, 
  Layers, 
  GitMerge, 
  Users, 
  ShieldCheck, 
  ArrowRight, 
  Check, 
  Clock, 
  Sparkles,
  HelpCircle
} from 'lucide-react';
import { CONSULTANCY_SERVICES } from '../data/consultancyData';
import { ConsultancyService } from '../types';

interface ServicesSectionProps {
  onSelectServiceForBooking: (serviceId: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectServiceForBooking }) => {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(CONSULTANCY_SERVICES[0].id);

  const getIcon = (name: string) => {
    switch (name) {
      case 'TrendingUp': return <TrendingUp className="w-5 h-5" />;
      case 'Cpu': return <Cpu className="w-5 h-5" />;
      case 'Layers': return <Layers className="w-5 h-5" />;
      case 'GitMerge': return <GitMerge className="w-5 h-5" />;
      case 'Users': return <Users className="w-5 h-5" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5" />;
      default: return <TrendingUp className="w-5 h-5" />;
    }
  };

  const activeService = CONSULTANCY_SERVICES.find(s => s.id === selectedServiceId) || CONSULTANCY_SERVICES[0];

  return (
    <section id="services" className="py-20 bg-slate-900 text-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/80 border border-blue-800/80 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3">
            Consulting Practices
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            High-Impact Strategic & Technical Advisory
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-300">
            We operate across six specialized advisory disciplines designed to eliminate operational friction, expand profit margins, and accelerate technology modernization.
          </p>
        </div>

        {/* Desktop Interactive Practice Selector & Deep Dive */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Services List / Tabs (Left 5 Cols) */}
          <div className="lg:col-span-5 space-y-3">
            {CONSULTANCY_SERVICES.map((service) => {
              const isSelected = service.id === selectedServiceId;
              return (
                <button
                  key={service.id}
                  id={`service-tab-${service.id}`}
                  onClick={() => setSelectedServiceId(service.id)}
                  className={`w-full text-left p-4 rounded-xl transition-all duration-200 border flex items-start gap-4 ${
                    isSelected
                      ? 'bg-blue-950/70 border-blue-500/80 shadow-lg shadow-blue-950/50'
                      : 'bg-slate-800/60 border-slate-700/60 hover:bg-slate-800 hover:border-slate-600'
                  }`}
                >
                  <div className={`p-2.5 rounded-lg flex-shrink-0 mt-0.5 ${
                    isSelected ? 'bg-blue-600 text-white shadow-md' : 'bg-slate-700 text-slate-300'
                  }`}>
                    {getIcon(service.iconName)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className={`text-base font-bold truncate ${isSelected ? 'text-white' : 'text-slate-200'}`}>
                        {service.title}
                      </h3>
                      {service.badge && (
                        <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30 flex-shrink-0">
                          {service.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Service Detailed Dossier (Right 7 Cols) */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-gradient-to-br from-slate-800 to-slate-850 border border-slate-700 p-6 sm:p-8 shadow-xl relative overflow-hidden">
              <div className="flex items-start justify-between gap-4 pb-6 border-b border-slate-700">
                <div className="flex items-center gap-3.5">
                  <div className="p-3 rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/30">
                    {getIcon(activeService.iconName)}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white tracking-tight">
                      {activeService.title}
                    </h3>
                    <div className="flex items-center gap-3 text-xs text-slate-400 mt-1">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-blue-400" />
                        Engagement: {activeService.engagementDuration}
                      </span>
                      <span>•</span>
                      <span className="text-emerald-400 font-semibold">
                        ROI: {activeService.typicalRoi}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => onSelectServiceForBooking(activeService.id)}
                  id="service-card-book-btn"
                  className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md transition-all hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-400 flex-shrink-0"
                >
                  <span>Book Consultation</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Service Description */}
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed my-5">
                {activeService.fullDescription}
              </p>

              {/* Grid: Key Outcomes & Deliverables */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
                {/* Outcomes */}
                <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-700/60">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-blue-400 mb-3 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    Target Outcomes
                  </h4>
                  <ul className="space-y-2.5">
                    {activeService.keyOutcomes.map((outcome, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-200">
                        <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Deliverables */}
                <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-700/60">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-400 mb-3 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5" />
                    Key Deliverables
                  </h4>
                  <ul className="space-y-2.5">
                    {activeService.deliverables.map((del, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-200">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 flex-shrink-0 mt-1.5" />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Best For Tag & Mobile Action */}
              <div className="pt-4 border-t border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="text-xs text-slate-400">
                  <span className="font-semibold text-slate-200">Ideal For: </span>
                  {activeService.bestFor}
                </div>

                <button
                  onClick={() => onSelectServiceForBooking(activeService.id)}
                  id="service-card-book-mobile-btn"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-semibold shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                  <span>Book for {activeService.title}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
