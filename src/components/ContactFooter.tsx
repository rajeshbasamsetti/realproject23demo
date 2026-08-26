import React, { useState } from 'react';
import { 
  Building2, 
  Mail, 
  Phone, 
  MapPin, 
  ShieldCheck, 
  ArrowRight, 
  Check, 
  Globe, 
  Linkedin, 
  Twitter 
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';

export const ContactFooter: React.FC = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim() && newsletterEmail.includes('@')) {
      setNewsletterSubscribed(true);
    }
  };

  const offices = [
    {
      city: 'New York (Headquarters)',
      address: 'One World Trade Center, Suite 7800',
      zip: 'New York, NY 10007',
      phone: '+1 (212) 555-0192'
    },
    {
      city: 'San Francisco',
      address: '555 California Street, 42nd Floor',
      zip: 'San Francisco, CA 94104',
      phone: '+1 (415) 555-0841'
    },
    {
      city: 'London',
      address: '22 Bishopsgate, Level 36',
      zip: 'London EC2N 4BQ, United Kingdom',
      phone: '+44 20 7946 0912'
    },
    {
      city: 'Singapore',
      address: 'Marina Bay Financial Centre, Tower 2',
      zip: 'Singapore 018983',
      phone: '+65 6789 0123'
    }
  ];

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Grid: Brand & Global Offices */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-slate-800">
          {/* Brand & Mission (Left 4 Cols) */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo size="lg" subtitleText="Growth & Enterprise Advisory" />

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              SME Consultancy is a premier management, growth, and technology advisory firm dedicated to small, medium, and scaling enterprises navigating complex commercial expansions, digital transformations, and operational efficiency.
            </p>

            <div className="flex items-center gap-3 text-xs text-slate-400 pt-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-emerald-400 font-medium">
                <ShieldCheck className="w-3.5 h-3.5" />
                SOC2 Type II & ISO 27001 Certified
              </span>
            </div>

            {/* Newsletter Subscription */}
            <div className="pt-4">
              <div className="text-xs font-bold uppercase text-white mb-2 tracking-wider">
                Quarterly Executive Briefing
              </div>
              <p className="text-xs text-slate-400 mb-3">
                Proprietary benchmarks, pricing insights, and cloud cost telemetry sent quarterly.
              </p>
              {newsletterSubscribed ? (
                <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-800/80 text-emerald-300 text-xs flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Subscribed! You will receive our next quarterly benchmark dossier.</span>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex items-center gap-2">
                  <input
                    type="email"
                    required
                    placeholder="executive@company.com"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-colors flex-shrink-0"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Global Office Locations (Right 8 Cols) */}
          <div className="lg:col-span-8">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-6 flex items-center gap-2">
              <Globe className="w-4 h-4 text-blue-400" />
              Global Practice Centers
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {offices.map((office, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 space-y-1.5">
                  <div className="text-sm font-bold text-white flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-blue-400 flex-shrink-0" />
                    {office.city}
                  </div>
                  <p className="text-xs text-slate-400 pl-6">{office.address}</p>
                  <p className="text-xs text-slate-400 pl-6">{office.zip}</p>
                  <p className="text-xs text-blue-400 font-mono-code pl-6 pt-1">{office.phone}</p>
                </div>
              ))}
            </div>

            {/* Direct Executive Hotline */}
            <div className="mt-6 p-4 rounded-xl bg-blue-950/30 border border-blue-900/40 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-blue-600 text-white">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-slate-400">Direct Partner Dispatch Desk</div>
                  <div className="text-sm font-mono-code font-bold text-white">+1 (800) 482-APEX (2739)</div>
                </div>
              </div>

              <a
                href="#booking-section"
                className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-colors"
              >
                Schedule Consultation
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} SME Consultancy Group LLC. All rights reserved. Strategic & Technical Advisory.
          </div>

          <div className="flex items-center space-x-6 text-slate-400">
            <a href="#privacy" onClick={(e) => e.preventDefault()} className="hover:text-slate-200">
              Mutual NDA Policy
            </a>
            <a href="#terms" onClick={(e) => e.preventDefault()} className="hover:text-slate-200">
              Engagement Terms
            </a>
            <a href="#security" onClick={(e) => e.preventDefault()} className="hover:text-slate-200">
              Data Security
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
