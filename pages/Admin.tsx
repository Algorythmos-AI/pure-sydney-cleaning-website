import React, { useEffect, useState } from 'react';
import { Booking } from '../types';
import { SERVICES } from '../constants';
import { Calendar, Clock, MapPin, User, Trash2 } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const Admin: React.FC = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('pureSydneyBookings');
    if (stored) {
      setBookings(JSON.parse(stored));
    }
  }, []);

  const clearBookings = () => {
      if (confirm('Are you sure you want to clear all bookings?')) {
          localStorage.removeItem('pureSydneyBookings');
          setBookings([]);
      }
  }

  const getServiceTitle = (id: string) => {
      return SERVICES.find(s => s.id === id)?.title || id;
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
            <div>
                <h1 className="text-3xl font-bold text-brand-secondary">Booking Management</h1>
                <p className="text-gray-600">View and manage customer requests (Simulated Backend)</p>
            </div>
            {bookings.length > 0 && (
                <Button variant="outline" size="sm" onClick={clearBookings} className="text-red-600 border-red-200 hover:bg-red-50 hover:border-red-300">
                    <Trash2 className="w-4 h-4 mr-2" /> Clear All
                </Button>
            )}
        </div>

        {bookings.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center border border-gray-200 shadow-sm">
            <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900">No bookings found</h3>
            <p className="text-gray-500">Submit a quote request to see it appear here.</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {bookings.map((booking) => (
              <div key={booking.id} className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col md:flex-row justify-between md:items-start gap-4">
                  
                  {/* Customer Info */}
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                        <User className="w-5 h-5 text-brand-primary mr-2" />
                        <h3 className="text-lg font-bold text-gray-900">{booking.customerName}</h3>
                    </div>
                    <div className="text-sm text-gray-600 space-y-1 ml-7">
                        <p>{booking.email}</p>
                        <p>{booking.mobile}</p>
                    </div>
                  </div>

                  {/* Booking Details */}
                  <div className="flex-1 border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 md:pl-6">
                     <div className="flex items-start mb-3">
                        <div className="bg-brand-light text-brand-secondary px-3 py-1 rounded text-sm font-bold">
                            {getServiceTitle(booking.serviceType)}
                        </div>
                        <span className="ml-3 text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded uppercase font-bold tracking-wide">
                            {booking.status}
                        </span>
                     </div>
                     <div className="space-y-2 text-sm text-gray-600">
                        <div className="flex items-center">
                            <Calendar className="w-4 h-4 mr-2 text-brand-primary" />
                            <span className="font-medium">{booking.date}</span>
                        </div>
                        <div className="flex items-center">
                            <Clock className="w-4 h-4 mr-2 text-brand-primary" />
                            <span className="font-medium">{booking.time}</span>
                        </div>
                        <div className="flex items-center">
                            <MapPin className="w-4 h-4 mr-2 text-brand-primary" />
                            <span>{booking.suburb}</span>
                        </div>
                     </div>
                  </div>

                  {/* Property Details */}
                  <div className="flex-1 border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 md:pl-6 text-sm">
                      <p className="font-semibold text-gray-900 mb-2">Property Details</p>
                      <ul className="space-y-1 text-gray-600">
                          <li>{booking.bedrooms} Bedrooms</li>
                          <li>{booking.bathrooms} Bathrooms</li>
                      </ul>
                      {booking.notes && (
                          <div className="mt-3 bg-gray-50 p-3 rounded text-gray-500 italic text-xs">
                              "{booking.notes}"
                          </div>
                      )}
                      <p className="mt-4 text-xs text-gray-400">
                          ID: {booking.id} • Submitted: {new Date(booking.createdAt).toLocaleDateString()}
                      </p>
                  </div>

                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};