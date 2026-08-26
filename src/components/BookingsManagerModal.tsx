import React, { useState } from 'react';
import { 
  X, 
  Calendar, 
  Clock, 
  Video, 
  Download, 
  ExternalLink, 
  Trash2, 
  CheckCircle2, 
  AlertCircle,
  Building2,
  User,
  ShieldCheck
} from 'lucide-react';
import { BookingSubmission } from '../types';
import { 
  deleteBooking, 
  downloadIcsFile, 
  generateGoogleCalendarUrl, 
  updateBookingStatus 
} from '../utils/bookingStorage';

interface BookingsManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookings: BookingSubmission[];
  onRefreshBookings: () => void;
  onNewBookingClick: () => void;
}

export const BookingsManagerModal: React.FC<BookingsManagerModalProps> = ({
  isOpen,
  onClose,
  bookings,
  onRefreshBookings,
  onNewBookingClick
}) => {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');

  if (!isOpen) return null;

  const handleDelete = (id: string) => {
    deleteBooking(id);
    onRefreshBookings();
  };

  const handleCancelStatus = (id: string) => {
    updateBookingStatus(id, 'cancelled');
    onRefreshBookings();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-3xl bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl text-slate-100 overflow-hidden my-8"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/90">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-blue-600/20 text-blue-400">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">My Advisory Sessions</h2>
              <p className="text-xs text-slate-400">Manage your scheduled strategic consultations</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Area */}
        <div className="p-6 max-h-[75vh] overflow-y-auto space-y-4">
          {bookings.length === 0 ? (
            <div className="text-center py-12 px-4 space-y-4 bg-slate-950/40 rounded-xl border border-slate-800">
              <div className="w-12 h-12 rounded-full bg-slate-800 text-slate-400 flex items-center justify-center mx-auto">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">No Consultations Scheduled Yet</h3>
                <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                  Schedule a complimentary 30-minute diagnostic session with our senior partners to benchmark your growth vectors.
                </p>
              </div>
              <button
                onClick={() => {
                  onClose();
                  onNewBookingClick();
                }}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs rounded-lg shadow-md"
              >
                Schedule Diagnostic Session
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {bookings.map((booking) => (
                <div
                  key={booking.id}
                  className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-4"
                >
                  {/* Top Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800/80">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono-code font-bold text-blue-400 bg-blue-950 px-2 py-0.5 rounded border border-blue-800/50">
                        {booking.referenceCode}
                      </span>
                      <span className="text-xs font-bold text-white">
                        {booking.serviceTitle}
                      </span>
                    </div>

                    <span className={`px-2 py-0.5 rounded text-[11px] font-bold uppercase ${
                      booking.status === 'confirmed'
                        ? 'bg-emerald-950 text-emerald-300 border border-emerald-800/80'
                        : 'bg-red-950 text-red-300 border border-red-800/80'
                    }`}>
                      {booking.status}
                    </span>
                  </div>

                  {/* Booking Details Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div>
                      <div className="text-slate-400">Date & Slot</div>
                      <div className="font-semibold text-white mt-0.5">
                        {booking.date} • {booking.timeSlot}
                      </div>
                      <div className="text-[11px] text-slate-500">{booking.timeZone}</div>
                    </div>

                    <div>
                      <div className="text-slate-400">Assigned Partner Lead</div>
                      <div className="font-semibold text-emerald-400 mt-0.5">
                        {booking.assignedLead}
                      </div>
                    </div>

                    <div>
                      <div className="text-slate-400">Organization / Client</div>
                      <div className="font-semibold text-slate-200 mt-0.5">
                        {booking.companyName} ({booking.fullName})
                      </div>
                    </div>
                  </div>

                  {/* Meeting Link Preview */}
                  <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2 text-slate-300">
                      <Video className="w-4 h-4 text-blue-400" />
                      <span className="font-mono-code text-blue-300">{booking.meetingLink}</span>
                    </div>
                    <span className="text-[11px] text-slate-400">HD Video Link</span>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/80">
                    <div className="flex items-center gap-2">
                      <a
                        href={generateGoogleCalendarUrl(booking)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Google Cal</span>
                      </a>

                      <button
                        onClick={() => downloadIcsFile(booking)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>.ICS File</span>
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      {booking.status === 'confirmed' && (
                        <button
                          onClick={() => handleCancelStatus(booking.id)}
                          className="px-2.5 py-1 text-xs text-red-400 hover:bg-red-950/40 rounded transition-colors"
                        >
                          Cancel Session
                        </button>
                      )}
                      <button
                        onClick={() => handleDelete(booking.id)}
                        className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-slate-800 rounded transition-colors"
                        title="Remove from history"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-900 border-t border-slate-800 flex items-center justify-between">
          <span className="text-xs text-slate-400 flex items-center gap-1">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            Sessions are confidential and stored in your browser session.
          </span>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
