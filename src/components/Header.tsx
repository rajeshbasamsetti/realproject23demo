import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  ChevronRight, 
  Menu, 
  X, 
  ShieldCheck, 
  Briefcase, 
  Award, 
  TrendingUp,
  Clock
} from 'lucide-react';
import { BookingSubmission } from '../types';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  onOpenBookings: () => void;
  bookingsCount: number;
  onSelectServiceForBooking: (serviceId: string) => void;
  onBookNowClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  onOpenBookings, 
  bookingsCount,
  onBookNowClick
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Client Results', href: '#case-studies' },
    { name: 'ROI Estimator', href: '#roi-calculator' },
    { name: 'Client Reviews', href: '#testimonials' },
    { name: 'Methodology', href: '#methodology' },
    { name: 'Leadership', href: '#consultants' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled 
          ? 'bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-white shadow-xl py-3.5' 
          : 'bg-slate-900 text-white border-b border-slate-800/80 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a 
            href="#" 
            className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-lg p-1"
            id="brand-logo-link"
          >
            <BrandLogo size="md" subtitleText="Growth & Enterprise Advisory" />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-7 text-sm font-medium text-slate-300">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-white transition-colors duration-150 relative py-1 focus:outline-none focus:text-blue-400"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center space-x-3">
            {/* My Bookings Button */}
            <button
              onClick={onOpenBookings}
              id="my-bookings-header-btn"
              className="relative inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-blue-500"
              title="View your booked consultations"
            >
              <Calendar className="w-4 h-4 text-blue-400" />
              <span>My Consultations</span>
              {bookingsCount > 0 && (
                <span className="inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] font-bold bg-blue-600 text-white rounded-full">
                  {bookingsCount}
                </span>
              )}
            </button>

            {/* Primary Book CTA */}
            <button
              onClick={onBookNowClick}
              id="header-book-consultation-cta"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-md shadow-blue-600/25 transition-all duration-150 hover:shadow-lg hover:shadow-blue-500/35 focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <span>Book Consultation</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex sm:hidden items-center space-x-2">
            {bookingsCount > 0 && (
              <button
                onClick={onOpenBookings}
                className="p-2 rounded-lg bg-slate-800 text-blue-400 relative"
                aria-label="View bookings"
              >
                <Calendar className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-blue-600 text-white rounded-full text-[10px] flex items-center justify-center font-bold">
                  {bookingsCount}
                </span>
              </button>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none"
              aria-label="Toggle Navigation Menu"
              id="mobile-menu-toggle-btn"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-slate-900 border-b border-slate-800 px-4 pt-3 pb-6 space-y-3 animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800 rounded-md"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-800 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBookings();
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-slate-800 text-slate-200 font-medium text-sm border border-slate-700"
            >
              <Calendar className="w-4 h-4 text-blue-400" />
              <span>My Bookings ({bookingsCount})</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onBookNowClick();
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-blue-600 text-white font-medium text-sm shadow-md"
            >
              <span>Book Strategic Consultation</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
