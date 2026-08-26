import React, { useState, useMemo } from 'react';
import { 
  Calculator, 
  TrendingUp, 
  DollarSign, 
  Clock, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles,
  PieChart
} from 'lucide-react';
import { RoiCalculationInput, RoiCalculationResult } from '../types';

interface RoiEstimatorProps {
  onApplyEstimatorToBooking: (result: {
    industry: string;
    revenue: string;
    objective: string;
    serviceId: string;
  }) => void;
}

export const RoiEstimator: React.FC<RoiEstimatorProps> = ({ onApplyEstimatorToBooking }) => {
  const [industry, setIndustry] = useState<string>('Technology & SaaS');
  const [revenueMillions, setRevenueMillions] = useState<number>(25);
  const [teamSize, setTeamSize] = useState<number>(120);
  const [objective, setObjective] = useState<RoiCalculationInput['primaryObjective']>('accelerate_growth');

  const calculationResult: RoiCalculationResult = useMemo(() => {
    const rev = revenueMillions * 1000000;
    let growthRate = 0.22; // default 22% upside
    let savingsRate = 0.08; // default 8% opex savings
    let recServiceId = 'strategy-growth';
    let trackName = 'Enterprise Growth & Monetization Track';
    let paybackMonths = 3.2;

    switch (objective) {
      case 'accelerate_growth':
        growthRate = industry.includes('Technology') ? 0.35 : 0.24;
        savingsRate = 0.05;
        recServiceId = 'strategy-growth';
        trackName = 'Commercial Growth & Pricing Restructure';
        paybackMonths = 3.5;
        break;
      case 'cost_reduction':
        growthRate = 0.08;
        savingsRate = 0.16;
        recServiceId = 'operational-excellence';
        trackName = 'Operational Lean & OpEx Rationalization';
        paybackMonths = 2.8;
        break;
      case 'tech_modernization':
        growthRate = 0.18;
        savingsRate = 0.14;
        recServiceId = 'digital-transformation';
        trackName = 'Cloud Architecture Modernization & AI Automation';
        paybackMonths = 4.1;
        break;
      case 'operational_efficiency':
        growthRate = 0.15;
        savingsRate = 0.12;
        recServiceId = 'operational-excellence';
        trackName = 'Supply Chain & Value Stream Optimization';
        paybackMonths = 3.0;
        break;
    }

    const estimatedUpside = Math.round(rev * growthRate);
    const estimatedCostSavings = Math.round((rev * 0.65) * savingsRate); // assumed 65% opex
    const efficiencyGain = Math.round((growthRate + savingsRate) * 100);

    return {
      estimatedUpside,
      estimatedCostSavings,
      efficiencyGainPercentage: efficiencyGain,
      recommendedServiceId: recServiceId,
      recommendedTrack: trackName,
      paybackPeriodMonths: paybackMonths
    };
  }, [industry, revenueMillions, teamSize, objective]);

  const formatCurrency = (val: number) => {
    if (val >= 1000000) {
      return `$${(val / 1000000).toFixed(1)}M`;
    }
    return `$${(val / 1000).toFixed(0)}k`;
  };

  const handleApply = () => {
    onApplyEstimatorToBooking({
      industry,
      revenue: `$${revenueMillions}M`,
      objective: objective.replace('_', ' '),
      serviceId: calculationResult.recommendedServiceId
    });
  };

  return (
    <section id="roi-calculator" className="py-20 bg-slate-950 text-slate-100 border-t border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/80 border border-blue-800/80 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3">
            Interactive Advisory Calculator
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Estimate Your Potential Enterprise Upside
          </h2>
          <p className="mt-3 text-base text-slate-300">
            Based on benchmarks from 140+ completed client transformations, simulate your expected revenue lift, cost savings, and payback period.
          </p>
        </div>

        {/* Calculator Main Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Controls Form (Left 6 Cols) */}
          <div className="lg:col-span-6 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Calculator className="w-5 h-5 text-blue-400" />
              Organizational Parameters
            </h3>

            {/* Industry Selector */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Industry Sector
              </label>
              <select
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Technology & SaaS">Technology & SaaS</option>
                <option value="Financial Services & FinTech">Financial Services & FinTech</option>
                <option value="Healthcare & Life Sciences">Healthcare & Life Sciences</option>
                <option value="E-Commerce & Retail">E-Commerce & Retail</option>
                <option value="Manufacturing & Logistics">Manufacturing & Logistics</option>
              </select>
            </div>

            {/* Annual Revenue Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  Current Annual Revenue
                </label>
                <span className="text-sm font-bold text-blue-400 font-mono-code">
                  ${revenueMillions} Million ARR
                </span>
              </div>
              <input
                type="range"
                min="2"
                max="200"
                step="1"
                value={revenueMillions}
                onChange={(e) => setRevenueMillions(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
              <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                <span>$2M (Emerging Scale-up)</span>
                <span>$100M</span>
                <span>$200M+ (Enterprise)</span>
              </div>
            </div>

            {/* Team Size Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  Full-Time Team Size
                </label>
                <span className="text-sm font-bold text-blue-400 font-mono-code">
                  {teamSize} Employees
                </span>
              </div>
              <input
                type="range"
                min="10"
                max="1000"
                step="10"
                value={teamSize}
                onChange={(e) => setTeamSize(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
              <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                <span>10 team members</span>
                <span>500</span>
                <span>1,000+</span>
              </div>
            </div>

            {/* Primary Objective */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Primary Strategic Objective
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[
                  { id: 'accelerate_growth', label: 'Accelerate Top-Line ARR Growth' },
                  { id: 'cost_reduction', label: 'Reduce OpEx & Redundancies' },
                  { id: 'tech_modernization', label: 'Modernize Tech & Architecture' },
                  { id: 'operational_efficiency', label: 'Optimize Process & Supply Chain' }
                ].map((obj) => (
                  <button
                    key={obj.id}
                    type="button"
                    onClick={() => setObjective(obj.id as RoiCalculationInput['primaryObjective'])}
                    className={`p-3 rounded-xl text-xs font-medium text-left border transition-all ${
                      objective === obj.id
                        ? 'bg-blue-600/20 border-blue-500 text-white shadow-sm'
                        : 'bg-slate-800/60 border-slate-700 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    {obj.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results Projection Card (Right 6 Cols) */}
          <div className="lg:col-span-6 rounded-2xl bg-gradient-to-br from-blue-950/70 via-slate-900 to-indigo-950/70 border border-blue-800/60 p-6 sm:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-700/80">
                <div>
                  <span className="text-[11px] uppercase tracking-wider font-bold text-blue-400">
                    Projected 18-Month Impact
                  </span>
                  <h4 className="text-xl font-bold text-white mt-0.5">
                    Modeled Upside Summary
                  </h4>
                </div>
                <div className="p-2 rounded-xl bg-blue-500/20 text-blue-300">
                  <TrendingUp className="w-5 h-5" />
                </div>
              </div>

              {/* Big Metrics Grid */}
              <div className="grid grid-cols-2 gap-4 my-6">
                {/* Metric 1 */}
                <div className="p-4 rounded-xl bg-slate-900/80 border border-blue-900/50">
                  <div className="text-xs text-slate-400 font-medium">Estimated New Revenue Lift</div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400 mt-1 tracking-tight">
                    +{formatCurrency(calculationResult.estimatedUpside)}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-1 font-mono-code">
                    ~+{calculationResult.efficiencyGainPercentage}% overall velocity
                  </div>
                </div>

                {/* Metric 2 */}
                <div className="p-4 rounded-xl bg-slate-900/80 border border-blue-900/50">
                  <div className="text-xs text-slate-400 font-medium">Estimated OpEx Savings</div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-blue-400 mt-1 tracking-tight">
                    {formatCurrency(calculationResult.estimatedCostSavings)}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-1 font-mono-code">
                    Annual recurring reduction
                  </div>
                </div>
              </div>

              {/* Recommended Track Box */}
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-700 space-y-2 mb-6">
                <div className="text-xs text-blue-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Recommended Advisory Track
                </div>
                <div className="text-base font-bold text-white">
                  {calculationResult.recommendedTrack}
                </div>
                <div className="text-xs text-slate-300 flex items-center gap-2 pt-1">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  <span>Estimated Payback Horizon: <strong className="text-emerald-400">{calculationResult.paybackPeriodMonths} Months</strong></span>
                </div>
              </div>
            </div>

            {/* Action CTA */}
            <div className="pt-4 border-t border-slate-700/80">
              <button
                onClick={handleApply}
                id="roi-apply-to-booking-btn"
                className="w-full flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-sm shadow-xl shadow-blue-600/30 transition-all hover:scale-[1.01]"
              >
                <span>Schedule Consultation for this Roadmap</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <p className="text-center text-[11px] text-slate-400 mt-2">
                Pre-fills the booking form with your selected parameters & recommended partner.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
