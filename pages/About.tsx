import React from 'react';
import { ShieldCheck, Users, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';

export const About: React.FC = () => {
  return (
    <div className="bg-white">
      <div className="bg-brand-light py-20 text-center px-4">
        <h1 className="text-4xl font-bold text-brand-secondary mb-4">About Pure Sydney</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">Locally owned, community focused, and dedicated to delivering the highest standard of clean.</p>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-20">
        <div className="prose prose-lg text-gray-600 mx-auto">
          <p className="mb-6">
            Pure Sydney Cleaning was founded on a simple premise: <strong>finding a reliable cleaner shouldn't be a gamble.</strong>
          </p>
          <p className="mb-6">
            We saw a gap in the market for a service that combined professional hotel-grade standards with the friendly, trustworthy nature of a local business. Since launching, we've helped hundreds of busy professionals, families, and businesses reclaim their time.
          </p>
          <p className="mb-12">
            We aren't just a booking agency. We are a team of dedicated cleaning professionals who take pride in our work.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center p-6 bg-gray-50 rounded-xl">
                <ShieldCheck className="w-10 h-10 text-brand-primary mx-auto mb-4" />
                <h3 className="font-bold text-lg mb-2">Fully Vetted</h3>
                <p className="text-sm">Every cleaner undergoes a strict interview process and police checks.</p>
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-xl">
                <Users className="w-10 h-10 text-brand-primary mx-auto mb-4" />
                <h3 className="font-bold text-lg mb-2">Employee Training</h3>
                <p className="text-sm">We train our staff on specific surface care and hygiene protocols.</p>
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-xl">
                <Heart className="w-10 h-10 text-brand-primary mx-auto mb-4" />
                <h3 className="font-bold text-lg mb-2">Local Support</h3>
                <p className="text-sm">We are Sydney locals supporting Sydney families.</p>
            </div>
        </div>

        <div className="bg-brand-secondary text-white rounded-2xl p-10 text-center">
            <h2 className="text-2xl font-bold mb-4">Join our happy customers</h2>
            <p className="mb-8 opacity-90">Experience the difference of a professional clean.</p>
            <Link to="/contact">
                <Button variant="primary" size="lg">Get a Quote</Button>
            </Link>
        </div>
      </div>
    </div>
  );
};