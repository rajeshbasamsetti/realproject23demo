import React from 'react';
import { 
  Search, 
  Compass, 
  Zap, 
  Award, 
  CheckCircle2, 
  ArrowRight,
  ShieldCheck,
  BarChart3
} from 'lucide-react';

export const MethodologySection: React.FC = () => {
  const steps = [
    {
      step: '01',
      phase: 'Diagnostic & Benchmark',
      timeline: 'Weeks 1 - 2',
      icon: Search,
      title: 'Deep Operational & Financial Audit',
      description: 'We conduct rigorous stakeholder interviews, code & architecture audits, and unit economic analyses to pinpoint exact structural bottlenecks.',
      deliverables: ['Quantitative Baseline Memo', 'Bottleneck Root-Cause Matrix', 'Priority Impact Ranking']
    },
    {
      step: '02',
      phase: 'Strategic Blueprint',
      timeline: 'Weeks 3 - 5',
      icon: Compass,
      title: 'Target Architecture & Operating Model',
      description: 'We construct full-fidelity target operating models, pricing formulas, and technical blueprints with detailed resource allocations.',
      deliverables: ['Target Operating Model (TOM)', 'Commercial Architecture Spec', '90-Day Execution Gantt']
    },
    {
      step: '03',
      phase: 'Sprint Execution',
      timeline: 'Weeks 6 - 12',
      icon: Zap,
      title: 'Hands-on Co-Piloting & Deployment',
      description: 'Our senior partners embed directly inside your daily workflows, writing code, restructuring deal pipelines, and unblocking deployment friction.',
      deliverables: ['Weekly Velocity Reviews', 'Direct Team Enablement', 'Production Milestone Deployments']
    },
    {
      step: '04',
      phase: 'Value Handover',
      timeline: 'Weeks 13 - 14',
      icon: Award,
      title: 'Governance & Sustainable Independence',
      description: 'We institute automated KPI telemetry dashboards and train your internal leaders so the organization thrives independently without perpetual reliance on consultants.',
      deliverables: ['Executive Board KPI Suite', 'Leadership Playbook Dossier', '6-Month Post-Audit Review']
    }
  ];

  return (
    <section id="methodology" className="py-20 bg-slate-900 text-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/80 border border-blue-800/80 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3">
            Engagement Framework
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Our 4-Phase Advisory Methodology
          </h2>
          <p className="mt-3 text-base text-slate-300">
            A proven sprint-based framework engineered to deliver measurable enterprise value without bureaucratic delays or endless slide presentations.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((stepItem, idx) => {
            const Icon = stepItem.icon;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-gradient-to-b from-slate-800 to-slate-850 border border-slate-700/80 p-6 flex flex-col justify-between shadow-xl relative hover:border-blue-500/50 transition-all duration-200"
              >
                <div>
                  {/* Step Header */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-2xl font-extrabold text-blue-400 font-mono-code">
                      {stepItem.step}
                    </span>
                    <span className="px-2.5 py-1 rounded-md text-[11px] font-bold bg-slate-900 text-slate-300 border border-slate-700 font-mono-code">
                      {stepItem.timeline}
                    </span>
                  </div>

                  {/* Icon & Title */}
                  <div className="flex items-center gap-2.5 mb-3">
                    <div className="p-2 rounded-lg bg-blue-600/20 text-blue-400">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      {stepItem.phase}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white mb-2 leading-snug">
                    {stepItem.title}
                  </h3>

                  <p className="text-xs text-slate-300 leading-relaxed mb-5">
                    {stepItem.description}
                  </p>
                </div>

                {/* Deliverables Box */}
                <div className="pt-4 border-t border-slate-700/70">
                  <div className="text-[11px] font-bold uppercase text-slate-400 mb-2">
                    Key Outputs
                  </div>
                  <ul className="space-y-1.5">
                    {stepItem.deliverables.map((del, dIdx) => (
                      <li key={dIdx} className="flex items-center gap-1.5 text-xs text-slate-200">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                        <span className="truncate">{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
