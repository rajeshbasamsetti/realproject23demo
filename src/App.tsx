/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { CaseStudyModal } from './components/CaseStudyModal';
import { TestimonialsWall } from './components/TestimonialsWall';
import { RoiEstimator } from './components/RoiEstimator';
import { MethodologySection } from './components/MethodologySection';
import { ConsultantsSection } from './components/ConsultantsSection';
import { BookingSection } from './components/BookingSection';
import { BookingsManagerModal } from './components/BookingsManagerModal';
import { FaqSection } from './components/FaqSection';
import { ContactFooter } from './components/ContactFooter';
import { BookingSubmission, CaseStudy } from './types';
import { getStoredBookings } from './utils/bookingStorage';
import { Calendar, CheckCircle2, X } from 'lucide-react';

export default function App() {
  const [bookings, setBookings] = useState<BookingSubmission[]>([]);
  const [isBookingsModalOpen, setIsBookingsModalOpen] = useState<boolean>(false);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(null);

  // Pre-fill state for booking form
  const [bookingServiceId, setBookingServiceId] = useState<string>('');
  const [bookingConsultantName, setBookingConsultantName] = useState<string>('');
  const [bookingIndustry, setBookingIndustry] = useState<string>('');
  const [bookingRevenue, setBookingRevenue] = useState<string>('');
  const [bookingObjective, setBookingObjective] = useState<string>('');

  // Toast notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    setBookings(getStoredBookings());
  }, []);

  const refreshBookings = () => {
    setBookings(getStoredBookings());
  };

  const scrollToBooking = () => {
    const el = document.getElementById('booking-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectServiceForBooking = (serviceId: string) => {
    setBookingServiceId(serviceId);
    scrollToBooking();
  };

  const handleSelectConsultantForBooking = (consultantName: string) => {
    setBookingConsultantName(consultantName);
    scrollToBooking();
  };

  const handleApplyRoiToBooking = (params: {
    industry: string;
    revenue: string;
    objective: string;
    serviceId: string;
  }) => {
    setBookingIndustry(params.industry);
    setBookingRevenue(params.revenue);
    setBookingObjective(params.objective);
    setBookingServiceId(params.serviceId);
    scrollToBooking();
    setToastMessage(`Applied ${params.industry} ROI parameters to your consultation form.`);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleBookingComplete = (newBooking: BookingSubmission) => {
    refreshBookings();
    setToastMessage(`Consultation confirmed! Reference Code: ${newBooking.referenceCode}`);
    setTimeout(() => setToastMessage(null), 6000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 max-w-md bg-slate-900 border border-emerald-500/80 text-white px-4 py-3 rounded-xl shadow-2xl flex items-center justify-between gap-3 animate-in fade-in slide-in-from-bottom-5 duration-200">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
            <span className="text-xs sm:text-sm font-medium">{toastMessage}</span>
          </div>
          <button
            onClick={() => setToastMessage(null)}
            className="p-1 rounded-md text-slate-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Navigation Header */}
      <Header
        bookingsCount={bookings.length}
        onOpenBookings={() => setIsBookingsModalOpen(true)}
        onSelectServiceForBooking={handleSelectServiceForBooking}
        onBookNowClick={scrollToBooking}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* 1. Hero with Key Executive Metrics */}
        <Hero
          onBookClick={scrollToBooking}
          onExploreCaseStudies={() => {
            const el = document.getElementById('case-studies');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* 2. Consultancy Services Suite */}
        <ServicesSection
          onSelectServiceForBooking={handleSelectServiceForBooking}
        />

        {/* 3. Past Client Experiences & Case Studies */}
        <CaseStudiesSection
          onSelectCaseStudy={(study) => setSelectedCaseStudy(study)}
          onBookConsultation={scrollToBooking}
        />

        {/* 4. Interactive ROI Estimator */}
        <RoiEstimator
          onApplyEstimatorToBooking={handleApplyRoiToBooking}
        />

        {/* 5. Client Testimonials & Reviews Wall */}
        <TestimonialsWall />

        {/* 6. 4-Phase Advisory Methodology */}
        <MethodologySection />

        {/* 7. Practice Leadership & Senior Partners */}
        <ConsultantsSection
          onSelectConsultant={handleSelectConsultantForBooking}
        />

        {/* 8. Interactive Consultation Booking & Contact Form */}
        <BookingSection
          initialServiceId={bookingServiceId}
          initialConsultantName={bookingConsultantName}
          initialIndustry={bookingIndustry}
          initialRevenue={bookingRevenue}
          initialObjective={bookingObjective}
          onBookingComplete={handleBookingComplete}
        />

        {/* 9. FAQ Section */}
        <FaqSection />
      </main>

      {/* Footer */}
      <ContactFooter />

      {/* Deep-Dive Case Study Modal */}
      <CaseStudyModal
        caseStudy={selectedCaseStudy}
        onClose={() => setSelectedCaseStudy(null)}
        onBookConsultation={() => {
          setSelectedCaseStudy(null);
          scrollToBooking();
        }}
      />

      {/* My Bookings Manager Modal Drawer */}
      <BookingsManagerModal
        isOpen={isBookingsModalOpen}
        onClose={() => setIsBookingsModalOpen(false)}
        bookings={bookings}
        onRefreshBookings={refreshBookings}
        onNewBookingClick={scrollToBooking}
      />
    </div>
  );
}
