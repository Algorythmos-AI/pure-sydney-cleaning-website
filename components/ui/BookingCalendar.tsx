import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Clock, Calendar as CalendarIcon, Ban, Sun, Moon, Sunrise, Stars } from 'lucide-react';
import { Booking } from '../../types';

interface BookingCalendarProps {
  onSelect: (date: Date, time: string) => void;
  selectedDate?: Date;
  selectedTime?: string;
}

const EARLY_SLOTS = ["05:00", "06:00"];
const DAY_SLOTS = ["07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00"];
const EVENING_SLOTS = ["17:00", "18:00", "19:00", "20:00", "21:00"];
const LATE_SLOTS = ["22:00", "23:00", "00:00"];

export const BookingCalendar: React.FC<BookingCalendarProps> = ({ onSelect, selectedDate, selectedTime }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [internalSelectedDate, setInternalSelectedDate] = useState<Date | undefined>(selectedDate);
  const [internalSelectedTime, setInternalSelectedTime] = useState<string | undefined>(selectedTime);
  const [existingBookings, setExistingBookings] = useState<Booking[]>([]);

  // Load existing bookings to prevent double booking
  useEffect(() => {
    const stored = localStorage.getItem('pureSydneyBookings');
    if (stored) {
      setExistingBookings(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
      setInternalSelectedDate(selectedDate);
      setInternalSelectedTime(selectedTime);
  }, [selectedDate, selectedTime]);

  const getDaysInMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  const getFirstDayOfMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1).getDay();

  const daysInMonth = getDaysInMonth(currentMonth);
  const firstDay = getFirstDayOfMonth(currentMonth);

  const prevMonth = () => {
    const today = new Date();
    if (currentMonth.getMonth() === today.getMonth() && currentMonth.getFullYear() === today.getFullYear()) return;
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const handleDateClick = (day: number) => {
    const newDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    if (isPast(day)) return;

    setInternalSelectedDate(newDate);
    setInternalSelectedTime(undefined); 
    onSelect(newDate, ''); 
  };

  const handleTimeClick = (time: string) => {
    setInternalSelectedTime(time);
    if (internalSelectedDate) {
      onSelect(internalSelectedDate, time);
    }
  };

  const isToday = (day: number) => {
    const today = new Date();
    return day === today.getDate() && 
           currentMonth.getMonth() === today.getMonth() && 
           currentMonth.getFullYear() === today.getFullYear();
  };

  const isSelectedDate = (day: number) => {
    return internalSelectedDate?.getDate() === day &&
           internalSelectedDate?.getMonth() === currentMonth.getMonth() &&
           internalSelectedDate?.getFullYear() === currentMonth.getFullYear();
  };

  // Strictly disable past dates
  const isPast = (day: number) => {
      const dateToCheck = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
      const today = new Date();
      today.setHours(0,0,0,0);
      return dateToCheck < today;
  };

  const isTimeAvailable = (time: string) => {
      if (!internalSelectedDate) return false;
      
      const dateStr = internalSelectedDate.toLocaleDateString('en-AU');

      // 1. Check REAL bookings from "database" (localStorage)
      const isRealBookingConflict = existingBookings.some(
        b => b.date === dateStr && b.time === time && b.status !== 'cancelled'
      );
      if (isRealBookingConflict) return false;

      // 2. Simulated Availability Logic (for demo purposes)
      // Pseudo-random deterministic hash to simulate random "taken" slots
      const hash = dateStr.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) + 
                   time.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
      
      // Roughly 10% of slots are randomly "booked"
      return hash % 10 !== 0; 
  };

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  
  const isCurrentMonth = () => {
      const today = new Date();
      return currentMonth.getMonth() === today.getMonth() && currentMonth.getFullYear() === today.getFullYear();
  };

  const renderTimeSlot = (time: string) => {
    const available = isTimeAvailable(time);
    const isSelected = internalSelectedTime === time;
    
    return (
      <button
          key={time}
          type="button"
          onClick={() => handleTimeClick(time)}
          disabled={!available}
          className={`
          py-2 px-1 text-xs sm:text-sm rounded-lg border transition-all duration-200 flex items-center justify-center
          ${isSelected
              ? 'bg-brand-primary text-white border-brand-primary shadow-md font-medium transform scale-[1.02]' 
              : available 
                  ? 'border-gray-200 text-brand-secondary hover:border-brand-primary hover:text-brand-primary bg-white hover:shadow-sm' 
                  : 'bg-gray-50 text-gray-300 border-gray-100 cursor-not-allowed opacity-60'}
          `}
      >
          {available ? time : <span className="flex items-center text-xs"><Ban className="w-3 h-3 mr-1"/> Taken</span>}
      </button>
    );
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
      {/* Calendar Header */}
      <div className="p-4 bg-brand-light flex justify-between items-center border-b border-gray-100">
        <button 
            onClick={prevMonth} 
            type="button" 
            disabled={isCurrentMonth()}
            className={`p-1 rounded-full transition-colors ${isCurrentMonth() ? 'text-gray-300 cursor-not-allowed' : 'hover:bg-white text-brand-secondary'}`}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <span className="font-bold text-brand-secondary flex items-center">
          <CalendarIcon className="w-4 h-4 mr-2 text-brand-primary opacity-70" />
          {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
        </span>
        <button onClick={nextMonth} type="button" className="p-1 hover:bg-white rounded-full transition-colors text-brand-secondary">
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <div className="p-4">
        {/* Days Header */}
        <div className="grid grid-cols-7 gap-1 text-center mb-2">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => (
            <div key={d} className="text-xs font-bold text-gray-400 py-1 uppercase tracking-wider">{d}</div>
          ))}
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-7 gap-1 text-center mb-6">
          {Array.from({ length: firstDay }).map((_, i) => (
            <div key={`empty-${i}`} />
          ))}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const past = isPast(day);
            const selected = isSelectedDate(day);
            const today = isToday(day);
            return (
              <button
                key={day}
                type="button"
                onClick={() => handleDateClick(day)}
                disabled={past}
                className={`
                  aspect-square rounded-full flex items-center justify-center text-sm transition-all relative
                  ${selected 
                    ? 'bg-brand-primary text-white font-bold shadow-md transform scale-105 ring-2 ring-offset-1 ring-brand-primary' 
                    : ''}
                  ${!selected && !past 
                    ? 'hover:bg-brand-light text-brand-secondary font-medium hover:text-brand-primary' 
                    : ''}
                  ${past 
                    ? 'text-gray-300 cursor-not-allowed bg-gray-50' 
                    : ''}
                  ${today && !selected 
                    ? 'border border-brand-primary text-brand-primary font-bold' 
                    : ''}
                `}
              >
                {day}
              </button>
            );
          })}
        </div>

        {/* Time Slots */}
        {internalSelectedDate ? (
          <div className="border-t border-gray-100 pt-4 animate-fadeIn space-y-5">
            <h4 className="text-sm font-bold text-brand-secondary mb-3 flex items-center justify-between">
                <span className="flex items-center">
                    <Clock className="w-4 h-4 mr-2 text-brand-primary" />
                    Available Times
                </span>
                <span className="text-xs font-normal text-gray-500">
                    {internalSelectedDate.toLocaleDateString('en-AU', { weekday: 'short', day: 'numeric', month: 'short' })}
                </span>
            </h4>
            
            {/* Early Morning Slots */}
            <div>
              <h5 className="flex items-center text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">
                <Sunrise className="w-3 h-3 mr-1 text-yellow-500" />
                Early Morning
              </h5>
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                {EARLY_SLOTS.map(time => renderTimeSlot(time))}
              </div>
            </div>

            {/* Day Slots */}
            <div>
              <h5 className="flex items-center text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">
                <Sun className="w-3 h-3 mr-1 text-orange-400" />
                Day Session
              </h5>
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                {DAY_SLOTS.map(time => renderTimeSlot(time))}
              </div>
            </div>

            {/* Evening Slots */}
            <div>
              <h5 className="flex items-center text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">
                <Moon className="w-3 h-3 mr-1 text-indigo-400" />
                Evening Session
              </h5>
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                {EVENING_SLOTS.map(time => renderTimeSlot(time))}
              </div>
            </div>

            {/* Late Night Slots */}
            <div>
              <h5 className="flex items-center text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">
                <Stars className="w-3 h-3 mr-1 text-purple-500" />
                Late Night
              </h5>
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                {LATE_SLOTS.map(time => renderTimeSlot(time))}
              </div>
            </div>
            
            {/* Visual Legend */}
            <div className="flex items-center justify-center space-x-6 text-xs text-gray-500 pt-3 border-t border-gray-50">
                <div className="flex items-center">
                    <div className="w-3 h-3 rounded-full bg-white border border-gray-300 mr-2"></div>
                    Available
                </div>
                <div className="flex items-center">
                    <div className="w-3 h-3 rounded-full bg-brand-primary mr-2"></div>
                    Selected
                </div>
                <div className="flex items-center">
                    <div className="w-3 h-3 rounded-full bg-gray-100 border border-gray-200 mr-2"></div>
                    Taken
                </div>
            </div>
          </div>
        ) : (
             <div className="border-t border-gray-100 pt-6 pb-2 flex flex-col items-center justify-center text-center text-gray-400">
                 <CalendarIcon className="w-8 h-8 mb-2 opacity-20" />
                 <p className="text-sm">Select a date above to see available times</p>
             </div>
        )}
      </div>
    </div>
  );
};