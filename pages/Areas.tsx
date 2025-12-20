import React from 'react';
import { MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { SERVICE_AREAS } from '../constants';

export const Areas: React.FC = () => {
  return (
    <div className="bg-white">
      <div className="bg-brand-light py-20 text-center px-4">
        <h1 className="text-4xl font-bold text-brand-secondary mb-4">Areas We Service</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">Providing premium cleaning services to homes and businesses across the entire Sydney metropolitan area.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICE_AREAS.map((region, idx) => (
                <div key={idx} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-center mb-4">
                        <MapPin className="w-6 h-6 text-brand-primary mr-3" />
                        <h2 className="text-xl font-bold text-brand-secondary">{region.name}</h2>
                    </div>
                    <p className="text-gray-500 mb-4 text-sm">Including suburbs:</p>
                    <div className="flex flex-wrap gap-2">
                        {region.suburbs.map((suburb, sIdx) => (
                            <span key={sIdx} className="bg-gray-50 text-gray-700 px-3 py-1 rounded text-sm">
                                {suburb}
                            </span>
                        ))}
                        <span className="text-gray-400 text-sm px-2 py-1">+ Surrounding areas</span>
                    </div>
                </div>
            ))}
        </div>

        <div className="mt-20 bg-brand-secondary rounded-2xl p-10 text-center text-white">
            <h2 className="text-2xl font-bold mb-4">Don't see your suburb?</h2>
            <p className="mb-8 text-gray-300 max-w-lg mx-auto">We are constantly expanding our team. Contact us to check if we have a cleaner available in your area.</p>
            <Link to="/contact">
                <Button variant="primary">Check Availability</Button>
            </Link>
        </div>
      </div>
    </div>
  );
};