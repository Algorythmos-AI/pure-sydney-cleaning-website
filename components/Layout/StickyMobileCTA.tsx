import React from 'react';
import { Phone, CalendarCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CONTACT_PHONE } from '../../constants';

export const StickyMobileCTA: React.FC = () => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-brand-primary border-t border-brand-primary p-4 pb-6 z-50 shadow-[0_-4px_12px_rgba(0,0,0,0.2)] flex gap-3">
      <a 
        href={`tel:${CONTACT_PHONE.replace(/\s/g, '')}`}
        className="flex-1 flex items-center justify-center bg-brand-secondary/90 text-white py-3.5 px-4 rounded-xl font-medium text-sm active:bg-brand-secondary transition-colors border border-transparent shadow-sm backdrop-blur-sm"
      >
        <Phone className="w-4 h-4 mr-2" />
        Call Us
      </a>
      <Link 
        to="/contact" 
        className="flex-[1.3] flex items-center justify-center bg-white text-brand-primary py-3.5 px-4 rounded-xl font-bold text-sm active:bg-gray-50 transition-all shadow-md active:scale-[0.98]"
      >
        <CalendarCheck className="w-5 h-5 mr-2" />
        Get Quote
      </Link>
    </div>
  );
};