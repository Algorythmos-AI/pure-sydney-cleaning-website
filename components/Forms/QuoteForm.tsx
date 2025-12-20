import React, { useState } from 'react';
import { Button } from '../ui/Button';
import { SERVICES } from '../../constants';
import { BookingCalendar } from '../ui/BookingCalendar';
import { CalendarCheck, AlertCircle, CheckCircle, Lock } from 'lucide-react';
import { Booking } from '../../types';

// Mock Email Service
const sendEmailNotification = async (booking: Booking) => {
    console.log("------------------------------------------------");
    console.log("📧 SENDING EMAIL NOTIFICATION VIA SMTP PROVIDER");
    console.log(`To: ${booking.email}`);
    console.log(`Subject: Booking Confirmation - Pure Sydney Cleaning`);
    console.log(`Body: Hi ${booking.customerName}, your booking for ${booking.serviceType} on ${booking.date} at ${booking.time} is pending confirmation.`);
    console.log("------------------------------------------------");
    return true; // Simulate success
};

export const QuoteForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState({
      fullName: '',
      mobile: '',
      email: '',
      suburb: '',
      serviceType: '',
      bedrooms: '2',
      bathrooms: '1',
      notes: ''
  });

  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState<string | undefined>(undefined);
  const [formErrors, setFormErrors] = useState<string[]>([]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleDateSelect = (date: Date, time: string) => {
      setSelectedDate(date);
      setSelectedTime(time);
      if (time) {
          setFormErrors(prev => prev.filter(e => e !== 'datetime' && e !== 'collision'));
      }
  };

  const checkAvailabilityCollision = (dateStr: string, time: string): boolean => {
      const existingBookings: Booking[] = JSON.parse(localStorage.getItem('pureSydneyBookings') || '[]');
      return existingBookings.some(b => b.date === dateStr && b.time === time && b.status !== 'cancelled');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errors = [];
    
    if (!selectedDate || !selectedTime) {
        errors.push('datetime');
    }

    if (errors.length > 0) {
        setFormErrors(errors);
        return;
    }

    // Backend Simulation: Check for double booking race condition
    const dateStr = selectedDate!.toLocaleDateString('en-AU');
    if (checkAvailabilityCollision(dateStr, selectedTime!)) {
        setFormErrors(['collision']);
        return;
    }

    setLoading(true);

    const newBooking: Booking = {
        id: Math.random().toString(36).substr(2, 9),
        customerName: formData.fullName,
        mobile: formData.mobile,
        email: formData.email,
        suburb: formData.suburb,
        serviceType: formData.serviceType || 'Not specified',
        bedrooms: formData.bedrooms,
        bathrooms: formData.bathrooms,
        date: dateStr,
        time: selectedTime || '',
        notes: formData.notes,
        status: 'pending',
        createdAt: new Date().toISOString()
    };

    try {
        // 1. Save to "Database"
        const existingBookings = JSON.parse(localStorage.getItem('pureSydneyBookings') || '[]');
        localStorage.setItem('pureSydneyBookings', JSON.stringify([newBooking, ...existingBookings]));

        // 2. Simulate Email Service
        await sendEmailNotification(newBooking);

        // 3. Simulate Network Latency
        setTimeout(() => {
            setLoading(false);
            setSubmitted(true);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 1500);

    } catch (error) {
        console.error("Booking failed", error);
        setLoading(false);
        alert("Something went wrong. Please try again.");
    }
  };

  const resetForm = () => {
      setSubmitted(false);
      setSelectedDate(undefined);
      setSelectedTime(undefined);
      setFormData({
        fullName: '',
        mobile: '',
        email: '',
        suburb: '',
        serviceType: '',
        bedrooms: '2',
        bathrooms: '1',
        notes: ''
      });
  };

  if (submitted) {
    return (
      <div className="bg-white p-10 rounded-2xl border border-gray-100 shadow-xl text-center">
        <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
             <CheckCircle className="w-10 h-10 text-brand-primary" />
        </div>
        <h3 className="text-3xl font-bold text-brand-secondary mb-4">Request Received!</h3>
        <p className="text-gray-600 mb-6 max-w-md mx-auto">
            Thanks {formData.fullName.split(' ')[0]}. We've received your booking request.
        </p>
        <div className="bg-brand-light p-6 rounded-xl inline-block w-full max-w-sm mb-8 border border-brand-primary/10">
            <p className="font-bold text-brand-primary text-xl mb-1">
                {selectedDate?.toLocaleDateString('en-AU', { weekday: 'long', day: 'numeric', month: 'long'})}
            </p>
            <p className="text-brand-secondary font-medium">
                at {selectedTime}
            </p>
            <div className="mt-4 pt-4 border-t border-brand-primary/10 text-sm text-gray-500">
                Service: {SERVICES.find(s => s.id === formData.serviceType)?.title || formData.serviceType}
            </div>
        </div>
        <div className="flex items-center justify-center text-sm text-gray-500 mb-8 bg-gray-50 py-2 px-4 rounded-full w-fit mx-auto">
             <CheckCircle className="w-4 h-4 mr-2 text-green-500" />
             Confirmation email sent to {formData.email}
        </div>
        <p className="text-gray-500 text-sm mb-8">
            One of our team members will be in touch with you shortly on <strong>{formData.mobile}</strong> to finalize details.
        </p>
        <Button onClick={resetForm} variant="outline">Book Another Service</Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 md:p-8 rounded-2xl shadow-xl border border-gray-100 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-brand-primary"></div>
      <h3 className="text-2xl font-bold text-brand-secondary mb-2">Get a Free Quote & Book</h3>
      <p className="text-gray-500 mb-6 text-sm flex items-center">
        <Lock className="w-3 h-3 mr-1" /> Secure SSL Booking
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
          <input 
            required 
            name="fullName"
            value={formData.fullName}
            onChange={handleInputChange}
            type="text" 
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition-all" 
            placeholder="John Doe" 
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Mobile Number</label>
          <input 
            required 
            name="mobile"
            value={formData.mobile}
            onChange={handleInputChange}
            type="tel" 
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition-all" 
            placeholder="0400 000 000" 
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
          <input 
            required 
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            type="email" 
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition-all" 
            placeholder="john@example.com" 
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Suburb</label>
          <input 
            required 
            name="suburb"
            value={formData.suburb}
            onChange={handleInputChange}
            type="text" 
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition-all" 
            placeholder="e.g. Bondi" 
          />
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Service Type</label>
        <select 
            name="serviceType"
            value={formData.serviceType}
            onChange={handleInputChange}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition-all bg-white"
        >
          <option value="">Select a service...</option>
          {SERVICES.map(s => <option key={s.id} value={s.id}>{s.title}</option>)}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Bedrooms</label>
          <select 
            name="bedrooms"
            value={formData.bedrooms}
            onChange={handleInputChange}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition-all bg-white"
          >
            {[1,2,3,4,5,6].map(num => <option key={num} value={num}>{num}{num === 6 ? '+' : ''}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Bathrooms</label>
          <select 
            name="bathrooms"
            value={formData.bathrooms}
            onChange={handleInputChange}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition-all bg-white"
          >
            {[1,2,3,4].map(num => <option key={num} value={num}>{num}{num === 4 ? '+' : ''}</option>)}
          </select>
        </div>
      </div>

      {/* Booking Calendar Integration */}
      <div className="mb-8">
        <label className="block text-sm font-medium text-gray-700 mb-3">Select Preferred Date & Time</label>
        <BookingCalendar 
            onSelect={handleDateSelect} 
            selectedDate={selectedDate} 
            selectedTime={selectedTime}
        />
        {formErrors.includes('datetime') && (
            <div className="flex items-center text-red-600 text-sm mt-3 bg-red-50 p-3 rounded-lg border border-red-100 animate-pulse">
                <AlertCircle className="w-4 h-4 mr-2" />
                Please select both a date and a time slot above.
            </div>
        )}
        {formErrors.includes('collision') && (
            <div className="flex items-center text-red-600 text-sm mt-3 bg-red-50 p-3 rounded-lg border border-red-100 animate-pulse">
                <AlertCircle className="w-4 h-4 mr-2" />
                Sorry, that slot was just taken. Please select another time.
            </div>
        )}
      </div>

      <div className="mb-8">
        <label className="block text-sm font-medium text-gray-700 mb-2">Any specific notes?</label>
        <textarea 
            name="notes"
            value={formData.notes}
            onChange={handleInputChange}
            rows={3} 
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition-all" 
            placeholder="e.g. Key in lockbox, beware of the cat..."
        ></textarea>
      </div>

      <Button fullWidth size="lg" type="submit" disabled={loading}>
        {loading ? 'Processing...' : 'Book Now & Pay Later'}
      </Button>
      <p className="text-xs text-gray-400 text-center mt-4">By submitting, you agree to our privacy policy. Your data is secure.</p>
    </form>
  );
};