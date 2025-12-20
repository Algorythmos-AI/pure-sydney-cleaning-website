import React from 'react';
import { QuoteForm } from '../components/Forms/QuoteForm';
import { MobileQuoteForm } from '../components/Forms/MobileQuoteForm';
import { Phone, Mail, MapPin } from 'lucide-react';
import { CONTACT_PHONE, CONTACT_EMAIL, SERVICE_AREAS } from '../constants';

export const Contact: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-brand-secondary mb-4">Get a Free Quote</h1>
          <p className="text-lg text-gray-600">Tell us about your home and we'll get back to you with a price within 60 minutes (during business hours).</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="font-bold text-lg mb-4 text-brand-secondary">Contact Details</h3>
                <div className="space-y-4">
                    <a href={`tel:${CONTACT_PHONE.replace(/\s/g, '')}`} className="flex items-center text-gray-600 hover:text-brand-primary transition-colors">
                        <Phone className="w-5 h-5 mr-3 text-brand-primary" />
                        {CONTACT_PHONE}
                    </a>
                    <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center text-gray-600 hover:text-brand-primary transition-colors">
                        <Mail className="w-5 h-5 mr-3 text-brand-primary" />
                        {CONTACT_EMAIL}
                    </a>
                </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="font-bold text-lg mb-4 text-brand-secondary">Service Areas</h3>
                <div className="space-y-4">
                    {SERVICE_AREAS.map((area, idx) => (
                        <div key={idx}>
                            <h4 className="font-medium text-sm text-gray-900">{area.name}</h4>
                            <p className="text-xs text-gray-500">{area.suburbs.join(", ")}</p>
                        </div>
                    ))}
                </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <div className="hidden md:block">
               <QuoteForm />
            </div>
            <div className="md:hidden">
               <MobileQuoteForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};