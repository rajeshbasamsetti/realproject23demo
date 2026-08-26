import React from 'react';
import { 
  ArrowRight, 
  CheckCircle2, 
  TrendingUp, 
  ShieldCheck, 
  Zap, 
  Users, 
  Calendar,
  Sparkles,
  Award
} from 'lucide-react';

interface HeroProps {
  onBookClick: () => void;
  onExploreCaseStudies: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBookClick, onExploreCaseStudies }) => {
  return (
    <section className="relative pt-28 pb-20 md:pt-36 md:pb-28 bg-slate-900 text-white overflow-hidden border-b border-slate-800">
      {/* Background Decorative Gradients */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-40 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl" />
        {/* Subtle grid pattern overlay */}
        <div 
          className="absolute inset-0 opacity-[0.03]" 
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)`,
            backgroundSize: '32px 32px'
          }} 
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Badge: Availability Notice */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-950/80 border border-blue-800/80 text-blue-300 text-xs font-semibold shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Senior Practice Partners Available</span>
            <span className="text-slate-500">•</span>
            <span className="text-slate-300">Complimentary 30-Min Diagnostic</span>
          </div>

          <div className="hidden sm:inline-flex items-center gap-1.5 text-xs text-slate-400 font-mono-code">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
            <span>100% Confidential • Mutual NDA Protected</span>
          </div>
        </div>

        {/* Main Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Copy & Actions */}
          <div className="lg:col-span-7 space-y-6">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
              Transforming <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-sky-300">
                Business Complexity
              </span> <br />
              Into Market Leadership.
            </h1>

            <p className="text-lg sm:text-xl text-slate-300 max-w-2xl font-light leading-relaxed">
              We are an elite management and technology advisory firm dedicated to small, medium, and scaling enterprises (SMEs). We help founders, executive leaders, and growing businesses unlock revenue bottlenecks, modernize technology, and achieve sustainable market leadership.
            </p>

            {/* Value Proposition Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 text-sm text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Led exclusively by Former C-Suite & Partners</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Proven 4.8x Average 18-Month ROI</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Outcome-focused sprint engagements</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Zero fluff: actionable blueprints & code</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={onBookClick}
                id="hero-book-diagnostic-btn"
                className="inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-base shadow-xl shadow-blue-600/30 hover:shadow-blue-500/40 hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                <Calendar className="w-5 h-5 text-blue-200" />
                <span>Book Strategic Diagnostic</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onExploreCaseStudies}
                id="hero-view-case-studies-btn"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-800/90 hover:bg-slate-700/90 text-slate-200 hover:text-white font-semibold text-base border border-slate-700 hover:border-slate-600 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-slate-500"
              >
                <span>View Past Client Outcomes</span>
              </button>
            </div>
          </div>

          {/* Right Column: Featured Impact Snapshot Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl bg-gradient-to-b from-slate-800/90 to-slate-900/90 border border-slate-700/80 p-6 sm:p-7 shadow-2xl backdrop-blur-sm">
              <div className="flex items-center justify-between pb-4 border-b border-slate-700/60">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-sm">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-white uppercase tracking-wider">Historical Client Impact</h2>
                    <p className="text-xs text-slate-400">Verified outcomes across 140+ audits</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 text-[11px] font-semibold bg-emerald-950/80 text-emerald-300 border border-emerald-800/60 rounded-md">
                  Audit Verified
                </span>
              </div>

              {/* 4 Quick Stat Callouts */}
              <div className="grid grid-cols-2 gap-4 my-5">
                <div className="p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/50">
                  <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">$420M+</div>
                  <div className="text-xs text-slate-400 mt-0.5 font-medium">Enterprise Value Created</div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/50">
                  <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400 tracking-tight">4.8x</div>
                  <div className="text-xs text-slate-400 mt-0.5 font-medium">Average 18-Mo ROI</div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/50">
                  <div className="text-2xl sm:text-3xl font-extrabold text-blue-400 tracking-tight">98.4%</div>
                  <div className="text-xs text-slate-400 mt-0.5 font-medium">Executive Retention Rate</div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/50">
                  <div className="text-2xl sm:text-3xl font-extrabold text-indigo-400 tracking-tight">6 - 12 wks</div>
                  <div className="text-xs text-slate-400 mt-0.5 font-medium">Avg Sprint Execution</div>
                </div>
              </div>

              {/* Mini Testimonial Quote */}
              <div className="rounded-xl bg-blue-950/30 border border-blue-900/40 p-3.5 text-xs text-slate-300 space-y-2">
                <p className="italic text-slate-200">
                  "SME Consultancy diagnosed our pricing bottlenecks and rebuilt our technical settlement pipeline in 14 weeks. Our ARR grew from $75M to $120M with $8.4M in annual OpEx savings."
                </p>
                <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                  <span className="font-semibold text-white">Marcus Vance, CEO — NovaPay</span>
                  <span className="text-blue-400 font-mono-code font-medium">+164% ARR Lift</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Trust Logos Bar */}
        <div className="mt-16 pt-8 border-t border-slate-800/80">
          <p className="text-center text-xs font-semibold uppercase tracking-widest text-slate-400 mb-6">
            Trusted by Leaders at High-Growth Enterprises & Capital Portfolios
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 md:gap-16 opacity-70 hover:opacity-90 transition-opacity">
            <span className="text-slate-300 font-bold text-base sm:text-lg tracking-wider font-mono-code">NOVAPAY</span>
            <span className="text-slate-300 font-bold text-base sm:text-lg tracking-wider font-editorial italic">MEDIVAULT</span>
            <span className="text-slate-300 font-bold text-base sm:text-lg tracking-wider">STRATA<span className="font-light text-blue-400">CLOUD</span></span>
            <span className="text-slate-300 font-bold text-base sm:text-lg tracking-wider">AEROLOGIX</span>
            <span className="text-slate-300 font-bold text-base sm:text-lg tracking-wider font-editorial">VERVE & CO</span>
            <span className="text-slate-300 font-bold text-base sm:text-lg tracking-wider">CRESTVIEW<span className="text-indigo-400">CAPITAL</span></span>
          </div>
        </div>
      </div>
    </section>
  );
};
