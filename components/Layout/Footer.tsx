import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, ShieldCheck, MapPin } from 'lucide-react';
import { SERVICES, CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_TEL, LEGAL_NAME, COMPANY_ACN, COMPANY_ABN } from '../../constants';
import { Button } from '../ui/Button';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark text-white pt-16 pb-24 md:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand & Trust */}
          <div className="space-y-6">
            <div className="text-2xl font-bold tracking-tight">
              Pure<span className="text-brand-primary">Sydney</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Sydney's most trusted cleaning service. We provide professional, reliable, and insured cleaning solutions for homes and businesses across all suburbs.
            </p>
            <div className="flex items-center space-x-2 text-brand-primary">
              <ShieldCheck className="w-5 h-5" />
              <span className="text-sm font-medium text-gray-300">Fully Insured & Police Checked</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Services</h3>
            <ul className="space-y-4">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link to={`/services/${service.slug}`} className="text-gray-400 hover:text-brand-accent text-sm transition-colors">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Support */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Company</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
              <li><Link to="/areas" className="hover:text-white transition-colors">Service Areas</Link></li>
              <li><Link to="/reviews" className="hover:text-white transition-colors">Reviews</Link></li>
              <li><Link to="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>

            <h3 className="text-lg font-semibold mt-8 mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href={`tel:${CONTACT_PHONE_TEL}`} className="hover:text-white transition-colors">
                  {CONTACT_PHONE}
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-white transition-colors">
                  {CONTACT_EMAIL}
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Form */}
          <div className="bg-white/5 p-6 rounded-xl border border-white/10">
            <h3 className="text-lg font-semibold mb-4">Quick Callback</h3>
            <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
              <input
                type="text"
                placeholder="Name"
                className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded text-sm text-white focus:outline-none focus:border-brand-primary"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded text-sm text-white focus:outline-none focus:border-brand-primary"
              />
              <Button size="sm" fullWidth>Request Call</Button>
            </form>
            <div className="flex space-x-2 mt-6 justify-center md:justify-start">
              <a href="#" className="text-gray-400 hover:text-white transition-colors p-2 -m-1"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors p-2 -m-1"><Instagram className="w-5 h-5" /></a>
            </div>
          </div>

        </div>

        <div className="border-t border-gray-800 mt-16 pt-8 text-center text-sm text-gray-500 space-y-2">
          <p>© {new Date().getFullYear()} {LEGAL_NAME}. All rights reserved.</p>
          <p className="text-xs text-gray-600">
            ACN {COMPANY_ACN} <span className="mx-2" aria-hidden="true">·</span> ABN {COMPANY_ABN}
          </p>
        </div>
      </div>
    </footer>
  );
};