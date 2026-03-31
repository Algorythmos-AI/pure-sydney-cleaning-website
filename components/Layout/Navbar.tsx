import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from '../ui/Button';
import { CONTACT_PHONE } from '../../constants';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Areas', path: '/areas' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-md z-40 border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <img 
              src="/logo.jpg" 
              alt="Pure Sydney Cleaning Logo" 
              className="h-10 sm:h-12 w-auto object-contain rounded-sm"
            />
            <span className="text-xl sm:text-2xl font-bold text-brand-secondary tracking-tight hidden sm:block">
              Pure<span className="text-brand-primary">Sydney</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium transition-colors ${
                  isActive(link.path) 
                    ? 'text-brand-primary' 
                    : 'text-brand-secondary hover:text-brand-primary'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="flex items-center space-x-4 ml-4">
               <a href={`tel:${CONTACT_PHONE.replace(/\s/g, '')}`} className="flex items-center text-brand-secondary font-medium hover:text-brand-primary">
                  <Phone className="w-4 h-4 mr-2" />
                  {CONTACT_PHONE}
               </a>
               <Link to="/contact">
                  <Button size="sm" variant="primary">Get a Quote</Button>
               </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={toggleMenu} className="text-brand-secondary hover:text-brand-primary p-2">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-3 rounded-md text-base font-medium ${
                  isActive(link.path)
                    ? 'bg-brand-light text-brand-primary'
                    : 'text-brand-secondary hover:bg-brand-light'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 space-y-3">
              <a href={`tel:${CONTACT_PHONE.replace(/\s/g, '')}`} className="block w-full text-center py-3 border border-gray-200 rounded-lg text-brand-secondary font-medium">
                Call {CONTACT_PHONE}
              </a>
              <Link to="/contact" onClick={() => setIsOpen(false)} className="block">
                <Button fullWidth>Get a Quote</Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};