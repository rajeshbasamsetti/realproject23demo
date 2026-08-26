import { BookingSubmission } from '../types';

const STORAGE_KEY = 'apex_consultancy_bookings_v1';

export function getStoredBookings(): BookingSubmission[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (err) {
    console.error('Failed to load bookings from localStorage', err);
    return [];
  }
}

export function saveBooking(booking: BookingSubmission): void {
  try {
    const current = getStoredBookings();
    const updated = [booking, ...current.filter(b => b.id !== booking.id)];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error('Failed to save booking', err);
  }
}

export function updateBookingStatus(id: string, status: BookingSubmission['status'], date?: string, timeSlot?: string): BookingSubmission | null {
  try {
    const current = getStoredBookings();
    let updatedBooking: BookingSubmission | null = null;
    const updated = current.map(b => {
      if (b.id === id) {
        updatedBooking = {
          ...b,
          status,
          ...(date ? { date } : {}),
          ...(timeSlot ? { timeSlot } : {})
        };
        return updatedBooking;
      }
      return b;
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updatedBooking;
  } catch (err) {
    console.error('Failed to update booking status', err);
    return null;
  }
}

export function deleteBooking(id: string): void {
  try {
    const current = getStoredBookings();
    const updated = current.filter(b => b.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error('Failed to delete booking', err);
  }
}

export function generateReferenceCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let randomPart = '';
  for (let i = 0; i < 4; i++) {
    randomPart += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  const year = new Date().getFullYear();
  return `SME-${year}-${randomPart}`;
}

export function generateGoogleCalendarUrl(booking: BookingSubmission): string {
  const title = encodeURIComponent(`Strategic Consultation: ${booking.serviceTitle} | SME Consultancy`);
  const details = encodeURIComponent(
    `Consultation with ${booking.assignedLead} (SME Consultancy Group)\n\n` +
    `Format: ${booking.consultationFormat.replace('_', ' ').toUpperCase()}\n` +
    `Reference ID: ${booking.referenceCode}\n` +
    `Client: ${booking.fullName} (${booking.companyName})\n` +
    `Meeting Link: ${booking.meetingLink}\n\n` +
    `Key Focus: ${booking.projectOverview || 'Strategic Diagnostic'}`
  );
  const location = encodeURIComponent(booking.meetingLink || 'SME Virtual Advisory Boardroom');
  
  // Format dates: assume standard 1 hour or 30 min duration
  const startStr = booking.date.replace(/-/g, '');
  // Default to 140000Z or approximate
  const dateFormatted = `${startStr}T140000Z/${startStr}T150000Z`;
  
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&location=${location}&dates=${dateFormatted}`;
}

export function downloadIcsFile(booking: BookingSubmission): void {
  const startStr = booking.date.replace(/-/g, '');
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//SME Consultancy Group//Consultation Booking//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:REQUEST',
    'BEGIN:VEVENT',
    `UID:${booking.id}@smeconsultancy.com`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
    `DTSTART:${startStr}T140000Z`,
    `DTEND:${startStr}T150000Z`,
    `SUMMARY:Strategic Consultation with SME Consultancy (${booking.referenceCode})`,
    `DESCRIPTION:Strategic session with ${booking.assignedLead}.\\nService: ${booking.serviceTitle}\\nMeeting Link: ${booking.meetingLink}\\nReference: ${booking.referenceCode}`,
    `LOCATION:${booking.meetingLink}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const link = document.createElement('a');
  link.href = window.URL.createObjectURL(blob);
  link.setAttribute('download', `SME_Consultation_${booking.referenceCode}.ics`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
