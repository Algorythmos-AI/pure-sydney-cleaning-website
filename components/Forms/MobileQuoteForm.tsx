import React, { useState } from 'react';
import { Button } from '../ui/Button';
import { SERVICES } from '../../constants';
import { BookingCalendar } from '../ui/BookingCalendar';
import { ArrowLeft, ArrowRight, CheckCircle, Minus, Plus, Calendar, Home, User, AlertCircle } from 'lucide-react';
import { Booking } from '../../types';

// Mock Email Logic
const sendEmailNotification = (booking: Booking) => {
    console.log("------------------------------------------------");
    console.log("📧 MOBILE: SENDING EMAIL NOTIFICATION");
    console.log(`To: ${booking.email}`);
    console.log(`Subject: Mobile Booking Confirmation`);
    console.log("------------------------------------------------");
};

export const MobileQuoteForm: React.FC = () => {
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [formData, setFormData] = useState({
        fullName: '',
        mobile: '',
        email: '',
        suburb: '',
        serviceType: '',
        bedrooms: 2,
        bathrooms: 1,
        notes: ''
    });

    const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
    const [selectedTime, setSelectedTime] = useState<string | undefined>(undefined);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const updateCount = (field: 'bedrooms' | 'bathrooms', delta: number) => {
        setFormData(prev => {
            const newValue = prev[field] + delta;
            if (newValue < 1) return prev;
            if (field === 'bedrooms' && newValue > 6) return prev;
            if (field === 'bathrooms' && newValue > 4) return prev;
            return { ...prev, [field]: newValue };
        });
    };

    const handleDateSelect = (date: Date, time: string) => {
        setSelectedDate(date);
        setSelectedTime(time);
        setError(null);
    };

    const checkAvailabilityCollision = (dateStr: string, time: string): boolean => {
        const existingBookings: Booking[] = JSON.parse(localStorage.getItem('pureSydneyBookings') || '[]');
        return existingBookings.some(b => b.date === dateStr && b.time === time && b.status !== 'cancelled');
    };

    const handleNext = () => {
        if (step === 1) {
            if (!formData.serviceType || !formData.suburb) {
                setError("Please select a service and enter your suburb.");
                return;
            }
        }
        if (step === 2) {
            if (!selectedDate || !selectedTime) {
                setError("Please select a preferred date and time.");
                return;
            }
            // Check collision before moving to contact details
            const dateStr = selectedDate.toLocaleDateString('en-AU');
            if (checkAvailabilityCollision(dateStr, selectedTime)) {
                setError("Sorry, that time slot was just taken. Please choose another.");
                return;
            }
        }
        setError(null);
        setStep(prev => prev + 1);
    };

    const handleBack = () => {
        setError(null);
        setStep(prev => prev - 1);
    };

    const handleSubmit = async () => {
        if (!formData.fullName || !formData.mobile || !formData.email) {
            setError("Please complete your contact details.");
            return;
        }

        setLoading(true);

        const dateStr = selectedDate ? selectedDate.toLocaleDateString('en-AU') : '';

        const newBooking: Booking = {
            id: Math.random().toString(36).substr(2, 9),
            customerName: formData.fullName,
            mobile: formData.mobile,
            email: formData.email,
            suburb: formData.suburb,
            serviceType: formData.serviceType || 'Not specified',
            bedrooms: formData.bedrooms.toString(),
            bathrooms: formData.bathrooms.toString(),
            date: dateStr,
            time: selectedTime || '',
            notes: formData.notes,
            status: 'pending',
            createdAt: new Date().toISOString()
        };

        const existingBookings = JSON.parse(localStorage.getItem('pureSydneyBookings') || '[]');
        localStorage.setItem('pureSydneyBookings', JSON.stringify([newBooking, ...existingBookings]));

        sendEmailNotification(newBooking);

        setTimeout(() => {
            setLoading(false);
            setSubmitted(true);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 1500);
    };

    if (submitted) {
        return (
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 text-center">
                <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-brand-primary" />
                </div>
                <h3 className="text-2xl font-bold text-brand-secondary mb-2">Request Sent!</h3>
                <p className="text-gray-600 mb-6 text-sm">
                    Thanks {formData.fullName.split(' ')[0]}. We've sent a confirmation email to <strong>{formData.email}</strong>.
                </p>
                <Button onClick={() => window.location.reload()} variant="outline" fullWidth>Book Another</Button>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
            {/* Progress Bar */}
            <div className="bg-gray-50 px-4 py-3 border-b border-gray-100 flex justify-between items-center">
                <div className="flex space-x-2">
                    {[1, 2, 3].map(i => (
                        <div key={i} className={`h-1.5 w-8 rounded-full transition-colors ${i <= step ? 'bg-brand-primary' : 'bg-gray-200'}`} />
                    ))}
                </div>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Step {step} of 3</span>
            </div>

            <div className="p-5">

                {/* Step 1: Service Details */}
                {step === 1 && (
                    <div className="animate-fadeIn space-y-6">
                        <div className="flex items-center text-brand-secondary mb-2">
                            <Home className="w-5 h-5 mr-2 text-brand-primary" />
                            <h3 className="text-lg font-bold">Property Details</h3>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Service Needed</label>
                            <select
                                name="serviceType"
                                value={formData.serviceType}
                                onChange={handleInputChange}
                                className="w-full p-3 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none"
                            >
                                <option value="">Select Service...</option>
                                {SERVICES.map(s => <option key={s.id} value={s.id}>{s.title}</option>)}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Suburb</label>
                            <input
                                type="text"
                                name="suburb"
                                value={formData.suburb}
                                onChange={handleInputChange}
                                className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none"
                                placeholder="e.g. Newtown"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-2 text-center">Bedrooms</label>
                                <div className="flex items-center justify-between bg-white rounded-lg border border-gray-200 px-2 py-1">
                                    <button onClick={() => updateCount('bedrooms', -1)} className="p-2 text-brand-primary active:bg-gray-100 rounded"><Minus className="w-4 h-4" /></button>
                                    <span className="font-bold text-lg text-brand-secondary">{formData.bedrooms}</span>
                                    <button onClick={() => updateCount('bedrooms', 1)} className="p-2 text-brand-primary active:bg-gray-100 rounded"><Plus className="w-4 h-4" /></button>
                                </div>
                            </div>
                            <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-2 text-center">Bathrooms</label>
                                <div className="flex items-center justify-between bg-white rounded-lg border border-gray-200 px-2 py-1">
                                    <button onClick={() => updateCount('bathrooms', -1)} className="p-2 text-brand-primary active:bg-gray-100 rounded"><Minus className="w-4 h-4" /></button>
                                    <span className="font-bold text-lg text-brand-secondary">{formData.bathrooms}</span>
                                    <button onClick={() => updateCount('bathrooms', 1)} className="p-2 text-brand-primary active:bg-gray-100 rounded"><Plus className="w-4 h-4" /></button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Step 2: Date & Time */}
                {step === 2 && (
                    <div className="animate-fadeIn space-y-4">
                        <div className="flex items-center text-brand-secondary mb-2">
                            <Calendar className="w-5 h-5 mr-2 text-brand-primary" />
                            <h3 className="text-lg font-bold">Preferred Time</h3>
                        </div>
                        <BookingCalendar
                            onSelect={handleDateSelect}
                            selectedDate={selectedDate}
                            selectedTime={selectedTime}
                        />
                    </div>
                )}

                {/* Step 3: Contact */}
                {step === 3 && (
                    <div className="animate-fadeIn space-y-4">
                        <div className="flex items-center text-brand-secondary mb-2">
                            <User className="w-5 h-5 mr-2 text-brand-primary" />
                            <h3 className="text-lg font-bold">Contact Details</h3>
                        </div>

                        <input
                            type="text"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleInputChange}
                            placeholder="Full Name"
                            className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none"
                        />
                        <input
                            type="tel"
                            inputMode="tel"
                            autoComplete="tel"
                            name="mobile"
                            value={formData.mobile}
                            onChange={handleInputChange}
                            placeholder="Mobile Number"
                            className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none"
                        />
                        <input
                            type="email"
                            inputMode="email"
                            autoComplete="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="Email Address"
                            className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none"
                        />
                        <textarea
                            name="notes"
                            value={formData.notes}
                            onChange={handleInputChange}
                            rows={2}
                            placeholder="Any special instructions? (Optional)"
                            className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none text-sm"
                        ></textarea>
                    </div>
                )}

                {/* Error Display */}
                {error && (
                    <div className="mt-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm flex items-start">
                        <AlertCircle className="w-4 h-4 mr-2 mt-0.5 shrink-0" />
                        {error}
                    </div>
                )}

                {/* Navigation */}
                <div className="mt-8 flex gap-3">
                    {step > 1 && (
                        <Button variant="ghost" onClick={handleBack} className="flex-1">
                            <ArrowLeft className="w-4 h-4 mr-2" /> Back
                        </Button>
                    )}
                    {step < 3 ? (
                        <Button onClick={handleNext} fullWidth className="flex-[2]">
                            Next Step <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                    ) : (
                        <Button onClick={handleSubmit} fullWidth disabled={loading} className="flex-[2]">
                            {loading ? 'Sending...' : 'Get Free Quote'}
                        </Button>
                    )}
                </div>

            </div>
        </div>
    );
};