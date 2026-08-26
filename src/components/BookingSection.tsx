import React, { useState, useEffect, useId } from 'react';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles, 
  ArrowRight, 
  User, 
  Mail, 
  Building2, 
  Phone, 
  FileText, 
  Download, 
  ExternalLink, 
  AlertCircle,
  HelpCircle,
  Video,
  Check
} from 'lucide-react';
import { 
  CONSULTATION_PACKAGES, 
  CONSULTANCY_SERVICES, 
  AVAILABLE_TIME_SLOTS, 
  CONSULTANTS 
} from '../data/consultancyData';
import { 
  BookingSubmission, 
  ConsultationFormat 
} from '../types';
import { 
  generateReferenceCode, 
  saveBooking, 
  generateGoogleCalendarUrl, 
  downloadIcsFile 
} from '../utils/bookingStorage';

interface BookingSectionProps {
  initialServiceId?: string;
  initialConsultantName?: string;
  initialIndustry?: string;
  initialRevenue?: string;
  initialObjective?: string;
  onBookingComplete: (booking: BookingSubmission) => void;
}

export const BookingSection: React.FC<BookingSectionProps> = ({
  initialServiceId,
  initialConsultantName,
  initialIndustry,
  initialRevenue,
  initialObjective,
  onBookingComplete
}) => {
  const formId = useId();

  // Package format
  const [selectedFormat, setSelectedFormat] = useState<ConsultationFormat>('discovery_30');
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    initialServiceId || CONSULTANCY_SERVICES[0].id
  );
  const [preferredConsultant, setPreferredConsultant] = useState<string>(
    initialConsultantName || 'Any Available Senior Partner'
  );

  // Date & Time
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>(AVAILABLE_TIME_SLOTS[1]);
  const [selectedTimeZone, setSelectedTimeZone] = useState<string>('Eastern Time (US - EST)');

  // Contact Info
  const [fullName, setFullName] = useState<string>('');
  const [workEmail, setWorkEmail] = useState<string>('');
  const [companyName, setCompanyName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [industry, setIndustry] = useState<string>(initialIndustry || 'Technology & SaaS');
  const [companyRevenue, setCompanyRevenue] = useState<string>(initialRevenue || '$10M - $50M');
  const [companySize, setCompanySize] = useState<string>('50 - 250 Employees');
  const [projectOverview, setProjectOverview] = useState<string>(
    initialObjective ? `Focus area: ${initialObjective}. Looking for strategic diagnostic and roadmap.` : ''
  );

  // States
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [confirmedBooking, setConfirmedBooking] = useState<BookingSubmission | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>('');

  // Generate next 10 business days for appointment picker
  const availableDates = React.useMemo(() => {
    const dates: { dateStr: string; displayDay: string; displayDate: string; isToday: boolean }[] = [];
    const now = new Date();
    let current = new Date(now);

    let count = 0;
    while (count < 10) {
      current.setDate(current.getDate() + 1);
      const dayOfWeek = current.getDay();
      // Skip weekends (0 = Sunday, 6 = Saturday)
      if (dayOfWeek !== 0 && dayOfWeek !== 6) {
        const yyyy = current.getFullYear();
        const mm = String(current.getMonth() + 1).padStart(2, '0');
        const dd = String(current.getDate()).padStart(2, '0');
        const dateStr = `${yyyy}-${mm}-${dd}`;
        
        const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        
        dates.push({
          dateStr,
          displayDay: dayNames[dayOfWeek],
          displayDate: `${monthNames[current.getMonth()]} ${current.getDate()}`,
          isToday: count === 0
        });
        count++;
      }
    }
    return dates;
  }, []);

  // Set default date to first available
  useEffect(() => {
    if (availableDates.length > 0 && !selectedDate) {
      setSelectedDate(availableDates[0].dateStr);
    }
  }, [availableDates, selectedDate]);

  // Sync prop updates
  useEffect(() => {
    if (initialServiceId) setSelectedServiceId(initialServiceId);
    if (initialConsultantName) setPreferredConsultant(initialConsultantName);
    if (initialIndustry) setIndustry(initialIndustry);
    if (initialRevenue) setCompanyRevenue(initialRevenue);
    if (initialObjective) {
      setProjectOverview(prev => prev || `Focus: ${initialObjective}. Inquiring regarding strategic diagnostic.`);
    }
  }, [initialServiceId, initialConsultantName, initialIndustry, initialRevenue, initialObjective]);

  const activePackage = CONSULTATION_PACKAGES.find(p => p.id === selectedFormat) || CONSULTATION_PACKAGES[0];
  const activeService = CONSULTANCY_SERVICES.find(s => s.id === selectedServiceId) || CONSULTANCY_SERVICES[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!fullName.trim()) {
      setErrorMessage('Please provide your full executive name.');
      return;
    }
    if (!workEmail.trim() || !workEmail.includes('@')) {
      setErrorMessage('Please provide a valid corporate work email.');
      return;
    }
    if (!companyName.trim()) {
      setErrorMessage('Please specify your organization / company name.');
      return;
    }
    if (!phone.trim()) {
      setErrorMessage('Please provide a direct contact phone number.');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const refCode = generateReferenceCode();
      const randomMeetId = Math.random().toString(36).substring(2, 9);
      
      const newBooking: BookingSubmission = {
        id: 'book_' + Date.now(),
        referenceCode: refCode,
        createdAt: new Date().toISOString(),
        status: 'confirmed',
        consultationFormat: selectedFormat,
        serviceId: selectedServiceId,
        serviceTitle: activeService.title,
        date: selectedDate,
        timeSlot: selectedTimeSlot,
        timeZone: selectedTimeZone,
        fullName,
        workEmail,
        companyName,
        phone,
        industry,
        companyRevenue,
        companySize,
        projectOverview,
        primaryGoal: activePackage.title,
        assignedLead: preferredConsultant === 'Any Available Senior Partner' 
          ? 'Dr. Helena Chen (Managing Partner)' 
          : preferredConsultant,
        meetingLink: `https://meet.apexadvisory.com/room/${randomMeetId}`
      };

      saveBooking(newBooking);
      setConfirmedBooking(newBooking);
      setIsSubmitting(false);
      onBookingComplete(newBooking);
    }, 900);
  };

  const handleResetBooking = () => {
    setConfirmedBooking(null);
    setErrorMessage('');
  };

  return (
    <section id="booking-section" className="py-20 bg-slate-900 text-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/80 border border-blue-800/80 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3">
            Direct Executive Scheduling
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Schedule a Strategic Consultation
          </h2>
          <p className="mt-3 text-base text-slate-300">
            Select your preferred consultation tier, choose an executive slot, and brief our senior partners on your strategic priorities.
          </p>
        </div>

        {confirmedBooking ? (
          /* Confirmation Card */
          <div className="max-w-3xl mx-auto bg-slate-950 border border-emerald-500/50 rounded-2xl p-6 sm:p-10 shadow-2xl animate-in fade-in duration-300">
            {/* Header Status */}
            <div className="text-center space-y-3 pb-8 border-b border-slate-800">
              <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/40">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-950 text-emerald-300 border border-emerald-800/80 uppercase tracking-widest">
                Consultation Confirmed
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                We're Ready for Your Advisory Session
              </h3>
              <p className="text-sm text-slate-400 max-w-md mx-auto">
                A calendar invitation and diagnostic briefing dossier have been assigned to your corporate email.
              </p>
            </div>

            {/* Session Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-8">
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                <div className="text-xs text-slate-400 font-medium">Reference Code</div>
                <div className="text-lg font-extrabold text-white font-mono-code">
                  {confirmedBooking.referenceCode}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                <div className="text-xs text-slate-400 font-medium">Advisory Format</div>
                <div className="text-sm font-bold text-blue-400">
                  {activePackage.title}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                <div className="text-xs text-slate-400 font-medium">Scheduled Date & Time</div>
                <div className="text-sm font-bold text-white">
                  {confirmedBooking.date} at {confirmedBooking.timeSlot}
                </div>
                <div className="text-[11px] text-slate-400">{confirmedBooking.timeZone}</div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                <div className="text-xs text-slate-400 font-medium">Assigned Lead Partner</div>
                <div className="text-sm font-bold text-emerald-400">
                  {confirmedBooking.assignedLead}
                </div>
              </div>
            </div>

            {/* Virtual Meeting Room Info */}
            <div className="p-4 rounded-xl bg-blue-950/40 border border-blue-800/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-blue-600 text-white">
                  <Video className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400">Encrypted Advisory Room</div>
                  <div className="text-sm font-mono-code text-blue-300 font-bold break-all">
                    {confirmedBooking.meetingLink}
                  </div>
                </div>
              </div>

              <span className="text-xs text-slate-400 font-medium flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                End-to-End Encrypted
              </span>
            </div>

            {/* Calendar CTAs */}
            <div className="space-y-3 pt-4 border-t border-slate-800">
              <div className="text-xs font-bold uppercase text-slate-400 text-center tracking-wider mb-2">
                Sync To Your Executive Calendar
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={generateGoogleCalendarUrl(confirmedBooking)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs shadow-md transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Add to Google Calendar</span>
                </a>

                <button
                  onClick={() => downloadIcsFile(confirmedBooking)}
                  className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Download .ICS (Apple/Outlook)</span>
                </button>
              </div>

              <div className="text-center pt-4">
                <button
                  onClick={handleResetBooking}
                  className="text-xs text-slate-400 hover:text-white underline"
                >
                  Schedule an additional consultation or edit details
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Main Booking Form */
          <div className="max-w-5xl mx-auto">
            {/* 1. Format Selection Tabs */}
            <div className="mb-10">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 text-center">
                Step 1: Choose Your Consultation Format
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {CONSULTATION_PACKAGES.map((pkg) => {
                  const isSelected = pkg.id === selectedFormat;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => setSelectedFormat(pkg.id as ConsultationFormat)}
                      className={`p-4 rounded-2xl text-left border transition-all relative flex flex-col justify-between ${
                        isSelected
                          ? 'bg-blue-950/80 border-blue-500 shadow-lg shadow-blue-950/60 scale-[1.02]'
                          : 'bg-slate-900/90 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div>
                        {pkg.badge && (
                          <span className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded mb-2 ${
                            isSelected ? 'bg-blue-500 text-white' : 'bg-slate-800 text-slate-300'
                          }`}>
                            {pkg.badge}
                          </span>
                        )}
                        <h4 className="text-sm font-bold text-white mb-1">
                          {pkg.title}
                        </h4>
                        <p className="text-xs text-blue-400 font-semibold mb-2">
                          {pkg.price}
                        </p>
                        <p className="text-[11px] text-slate-400 leading-relaxed mb-3">
                          {pkg.idealFor}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-300">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          {pkg.duration}
                        </span>
                        {isSelected && <Check className="w-4 h-4 text-blue-400 font-bold" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Main Booking Grid: Scheduling & Client Details */}
            <form onSubmit={handleSubmit} className="bg-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-8">
              {/* Practice & Consultant Preferences */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6 border-b border-slate-800">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                    Consulting Practice Area
                  </label>
                  <select
                    value={selectedServiceId}
                    onChange={(e) => setSelectedServiceId(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {CONSULTANCY_SERVICES.map(s => (
                      <option key={s.id} value={s.id}>{s.title}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                    Preferred Senior Partner Lead
                  </label>
                  <select
                    value={preferredConsultant}
                    onChange={(e) => setPreferredConsultant(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Any Available Senior Partner">Any Available Senior Partner (Fastest Match)</option>
                    {CONSULTANTS.map(c => (
                      <option key={c.id} value={c.name}>{c.name} — {c.practiceArea}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Date & Time Slot Picker */}
              <div className="space-y-4 pb-6 border-b border-slate-800">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    Step 2: Select Date & Time Slot
                  </label>
                  
                  {/* Timezone Selector */}
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400">Timezone:</span>
                    <select
                      value={selectedTimeZone}
                      onChange={(e) => setSelectedTimeZone(e.target.value)}
                      className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    >
                      <option value="Eastern Time (US - EST)">Eastern Time (US - EST)</option>
                      <option value="Central Time (US - CST)">Central Time (US - CST)</option>
                      <option value="Pacific Time (US - PST)">Pacific Time (US - PST)</option>
                      <option value="Greenwich Mean Time (GMT / UTC)">Greenwich Mean Time (GMT)</option>
                      <option value="Central European Time (CET)">Central European Time (CET)</option>
                      <option value="Singapore / Hong Kong (SGT)">Singapore / Asia (SGT)</option>
                    </select>
                  </div>
                </div>

                {/* Dynamic Date Horizontal Selector */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                  {availableDates.map((item) => {
                    const isSelected = selectedDate === item.dateStr;
                    return (
                      <button
                        key={item.dateStr}
                        type="button"
                        onClick={() => setSelectedDate(item.dateStr)}
                        className={`p-3 rounded-xl border text-center transition-all ${
                          isSelected
                            ? 'bg-blue-600 border-blue-500 text-white shadow-md'
                            : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
                        }`}
                      >
                        <div className="text-[11px] font-semibold uppercase opacity-80">{item.displayDay}</div>
                        <div className="text-sm font-bold mt-0.5">{item.displayDate}</div>
                      </button>
                    );
                  })}
                </div>

                {/* Time Slots Grid */}
                <div>
                  <div className="text-xs text-slate-400 mb-2 font-medium">Available Executive Slots:</div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
                    {AVAILABLE_TIME_SLOTS.map((slot) => {
                      const isSelected = selectedTimeSlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedTimeSlot(slot)}
                          className={`py-2 px-3 rounded-lg border text-xs font-semibold transition-all ${
                            isSelected
                              ? 'bg-indigo-600 border-indigo-500 text-white shadow'
                              : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Client & Organization Details */}
              <div className="space-y-4">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                  Step 3: Executive Contact & Project Briefing
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">
                      Full Name & Executive Title *
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        placeholder="e.g. Eleanor Vance (VP of Operations)"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  {/* Work Email */}
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">
                      Corporate Work Email *
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        required
                        placeholder="eleanor@company.com"
                        value={workEmail}
                        onChange={(e) => setWorkEmail(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  {/* Company Name */}
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">
                      Company / Organization Name *
                    </label>
                    <div className="relative">
                      <Building2 className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        placeholder="e.g. Acme Enterprise / Growth Ventures"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">
                      Direct Contact Phone *
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        required
                        placeholder="+1 (555) 234-5678"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  {/* Industry */}
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">
                      Industry Sector
                    </label>
                    <select
                      value={industry}
                      onChange={(e) => setIndustry(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="Technology & SaaS">Technology & SaaS</option>
                      <option value="Financial Services & FinTech">Financial Services & FinTech</option>
                      <option value="Healthcare & Life Sciences">Healthcare & Life Sciences</option>
                      <option value="E-Commerce & Retail">E-Commerce & Retail</option>
                      <option value="Manufacturing & Logistics">Manufacturing & Logistics</option>
                      <option value="Other Enterprise">Other Enterprise</option>
                    </select>
                  </div>

                  {/* Revenue Scale */}
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">
                      Annual Revenue / Stage
                    </label>
                    <select
                      value={companyRevenue}
                      onChange={(e) => setCompanyRevenue(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="Seed / Series A (<$5M ARR)">Seed / Series A (&lt;$5M ARR)</option>
                      <option value="$5M - $25M ARR">$5M - $25M ARR</option>
                      <option value="$25M - $100M ARR">$25M - $100M ARR</option>
                      <option value="$100M+ ARR (Enterprise)">$100M+ ARR (Enterprise)</option>
                    </select>
                  </div>
                </div>

                {/* Briefing notes */}
                <div>
                  <label className="block text-xs text-slate-400 mb-1">
                    Primary Strategic Challenge / Project Context (Optional but recommended)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Briefly describe your key growth hurdles, technical debt, or operational goals so our partners can review data in advance..."
                    value={projectOverview}
                    onChange={(e) => setProjectOverview(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Error Banner if any */}
              {errorMessage && (
                <div className="p-4 rounded-xl bg-red-950/50 border border-red-800/80 text-red-200 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Submit Action */}
              <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Protected by Mutual NDA • No Junior Staff Assigned</span>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  id="submit-consultation-booking-btn"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-sm shadow-xl shadow-blue-600/30 transition-all hover:scale-105 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Confirming Executive Slot...</span>
                    </>
                  ) : (
                    <>
                      <span>Confirm {activePackage.title}</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
};
