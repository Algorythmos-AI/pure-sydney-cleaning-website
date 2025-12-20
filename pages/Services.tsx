import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Shield, Clock, ThumbsUp, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { SERVICES, COMMON_ADDONS, HOW_IT_WORKS_STEPS, CONTACT_PHONE } from '../constants';

export const Services: React.FC = () => {
  return (
    <div className="bg-white">
      {/* 1. Hero Section */}
      <section className="relative bg-brand-light py-20 lg:py-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-brand-secondary mb-6">
            Professional Cleaning Services <br className="hidden md:block"/> Across <span className="text-brand-primary">Sydney</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
            From weekly maintenance to end-of-lease deep cleans, we have a tailored package to suit your home and schedule. Reliable, insured, and thorough.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/contact">
              <Button size="lg">Get a Free Quote</Button>
            </Link>
            <a href={`tel:${CONTACT_PHONE.replace(/\s/g, '')}`}>
              <Button variant="secondary" size="lg">Call {CONTACT_PHONE}</Button>
            </a>
          </div>
        </div>
      </section>

      {/* 2. Services Introduction */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-brand-secondary mb-6">Cleaning Solutions for Every Need</h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Whether you're a busy professional in Surry Hills, a family in the Hills District, or a business in Parramatta, Pure Sydney Cleaning delivers consistency you can count on. Our teams carry their own equipment and eco-friendly products, offering flexible scheduling from 7am to 6pm, 7 days a week.
          </p>
        </div>
      </section>

      {/* 3. Services Grid */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {SERVICES.map((service) => (
              <div key={service.id} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-brand-light rounded-xl flex items-center justify-center">
                    <service.icon className="w-7 h-7 text-brand-green" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-brand-secondary">{service.title}</h3>
                    <p className="text-brand-primary font-medium">{service.priceStart === '$60/hr' ? 'From $60/hr' : `From ${service.priceStart}`}</p>
                  </div>
                </div>
                <p className="text-gray-600 mb-6 flex-grow">{service.shortDescription}</p>
                <div className="bg-brand-alt/50 rounded-lg p-5 mb-8">
                  <h4 className="font-semibold text-brand-secondary mb-3 text-sm uppercase tracking-wide">Includes:</h4>
                  <ul className="space-y-2">
                    {service.features.slice(0, 4).map((feature, idx) => (
                      <li key={idx} className="flex items-start text-sm text-gray-700">
                        <CheckCircle className="w-4 h-4 text-brand-green mt-0.5 mr-2 shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link to={`/services/${service.slug}`} className="mt-auto">
                  <Button variant="secondary" fullWidth className="group">
                    Learn More <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Optional Add-ons */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-brand-secondary mb-4">Optional Extras</h2>
            <p className="text-gray-600">Customise your clean with these popular add-ons.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {COMMON_ADDONS.map((addon, idx) => (
              <div key={idx} className="border border-gray-200 rounded-xl p-6 hover:border-brand-primary/30 transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-lg text-brand-secondary">{addon.title}</h3>
                  <span className="text-sm font-semibold text-brand-primary bg-brand-light px-2 py-1 rounded">{addon.price}</span>
                </div>
                <p className="text-gray-600 text-sm">{addon.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why Choose Us */}
      <section className="py-20 bg-brand-secondary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Why Choose Pure Sydney?</h2>
            <p className="text-gray-300 text-lg">We don't just clean; we care for your home.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <Clock className="w-10 h-10 text-brand-primary mx-auto mb-4" />
              <h3 className="font-bold text-lg mb-2">Reliable & Punctual</h3>
              <p className="text-gray-400 text-sm">We value your time. Our team arrives within a 1-hour window.</p>
            </div>
            <div>
              <Shield className="w-10 h-10 text-brand-primary mx-auto mb-4" />
              <h3 className="font-bold text-lg mb-2">Fully Vetted</h3>
              <p className="text-gray-400 text-sm">Every cleaner is police-checked, insured, and rigorously trained.</p>
            </div>
            <div>
              <ThumbsUp className="w-10 h-10 text-brand-primary mx-auto mb-4" />
              <h3 className="font-bold text-lg mb-2">Satisfaction Guarantee</h3>
              <p className="text-gray-400 text-sm">Not happy? Let us know within 24 hours and we'll re-clean for free.</p>
            </div>
            <div>
              <CheckCircle className="w-10 h-10 text-brand-primary mx-auto mb-4" />
              <h3 className="font-bold text-lg mb-2">Eco-Friendly Options</h3>
              <p className="text-gray-400 text-sm">Safe products available for homes with pets and children.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. How It Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-brand-secondary mb-16">Simple 3-Step Process</h2>
          <div className="grid md:grid-cols-3 gap-12">
            {HOW_IT_WORKS_STEPS.map((step, idx) => (
              <div key={idx} className="relative">
                 <div className="w-20 h-20 bg-brand-light rounded-full flex items-center justify-center mx-auto mb-6 z-10 relative">
                    <step.icon className="w-8 h-8 text-brand-primary" />
                 </div>
                 <h3 className="text-xl font-bold text-brand-secondary mb-2">{step.title}</h3>
                 <p className="text-gray-600">{step.desc}</p>
                 {idx < 2 && (
                    <div className="hidden md:block absolute top-10 left-1/2 w-full h-0.5 bg-gray-100 -z-0 transform translate-x-1/2"></div>
                 )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Strong CTA */}
      <section className="bg-brand-light py-20">
         <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-brand-secondary mb-6">Ready to reclaim your weekends?</h2>
            <p className="text-xl text-gray-600 mb-10">Get a custom quote in under 60 seconds and experience the Pure Sydney difference.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
               <Link to="/contact">
                  <Button size="lg" className="w-full sm:w-auto">Request a Free Quote</Button>
               </Link>
               <a href={`tel:${CONTACT_PHONE.replace(/\s/g, '')}`}>
                  <Button variant="secondary" size="lg" className="w-full sm:w-auto">Call {CONTACT_PHONE}</Button>
               </a>
            </div>
         </div>
      </section>
    </div>
  );
};