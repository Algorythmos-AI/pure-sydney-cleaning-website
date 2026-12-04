import React from 'react';
import { Link } from 'react-router-dom';
import { Star, CheckCircle, Shield, Clock, MapPin } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { SERVICES, REVIEWS, HOW_IT_WORKS_STEPS, CONTACT_PHONE, CONTACT_PHONE_TEL } from '../constants';

export const Home: React.FC = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-brand-light via-brand-alt to-blue-50/50 overflow-hidden pt-12 pb-20 lg:pt-24 lg:pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center bg-white px-3 py-1 rounded-full shadow-sm border border-brand-primary/10 mb-6">
                <Star className="w-4 h-4 text-brand-accent fill-brand-accent mr-2" />
                <span className="text-sm font-medium text-brand-secondary">Sydney's #1 Rated Cleaning Team</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-brand-secondary tracking-tight leading-tight mb-6">
                Professional Cleaning, <br className="hidden sm:block" />
                <span className="text-brand-primary">Pure Peace of Mind.</span>
              </h1>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-lg">
                Reliable, police-checked, and fully insured cleaners for your home or office. Experience the freshest clean in Sydney.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact">
                  <Button size="lg" className="w-full sm:w-auto" variant="primary">Get a Free Quote</Button>
                </Link>
                <Link to="/services">
                  <Button variant="secondary" size="lg" className="w-full sm:w-auto">View Services</Button>
                </Link>
              </div>
              <div className="mt-10 flex items-center gap-6 text-sm text-gray-500">
                <div className="flex items-center"><Shield className="w-4 h-4 mr-2 text-brand-primary" /> Fully Insured</div>
                <div className="flex items-center"><CheckCircle className="w-4 h-4 mr-2 text-brand-primary" /> Satisfaction Guarantee</div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border-4 border-white transform hover:scale-[1.01] transition-transform duration-500">
                <img
                  src="/hero-cleaning.jpg"
                  alt="Sparkling clean living room in Sydney"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl border border-gray-50 hidden md:block animate-fadeIn">
                <div className="flex items-center gap-4">
                  <div className="bg-brand-light p-3 rounded-full">
                    <Star className="w-6 h-6 text-brand-primary fill-brand-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-brand-secondary">4.9/5</p>
                    <p className="text-sm text-gray-500">Average Rating</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-brand-secondary mb-4">Our Cleaning Services</h2>
            <p className="text-gray-600 text-lg">Whether you need a weekly spruce-up or a deep bond clean, we have a tailored package for you.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service) => (
              <Link
                key={service.id}
                to={`/services/${service.slug}`}
                className="group p-6 rounded-2xl border border-gray-100 bg-white shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 hover:border-brand-primary/20"
              >
                <div className="w-12 h-12 bg-brand-light rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-primary transition-colors">
                  <service.icon className="w-6 h-6 text-brand-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-brand-secondary mb-3">{service.title}</h3>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">{service.shortDescription}</p>
                <span className="text-brand-primary font-medium text-sm flex items-center group-hover:underline">
                  Learn more <span className="ml-1">→</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-brand-alt">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-brand-secondary mb-4">How It Works</h2>
            <p className="text-lg text-gray-600">Booking a cleaner shouldn't be a headache. Here's our simple process.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            {HOW_IT_WORKS_STEPS.map((step, idx) => (
              <div key={idx} className="text-center px-4">
                <div className="w-20 h-20 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-6 relative border border-gray-100">
                  <step.icon className="w-8 h-8 text-brand-primary" />
                  <div className="absolute -top-3 -right-3 w-8 h-8 bg-brand-dark text-white rounded-full flex items-center justify-center font-bold text-sm shadow-md">
                    {idx + 1}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-brand-secondary mb-3">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link to="/contact">
              <Button size="lg">Get a Quote</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-brand-secondary text-center mb-16">What Sydney Locals Say</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {REVIEWS.map((review) => (
              <div key={review.id} className="bg-brand-light p-8 rounded-2xl border border-gray-100">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-brand-accent fill-brand-accent" />
                  ))}
                </div>
                <p className="text-brand-secondary mb-6 italic">"{review.text}"</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-brand-secondary">{review.name}</p>
                    <p className="text-sm text-gray-500">{review.location}</p>
                  </div>
                  <span className="text-xs text-gray-400">{review.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="bg-brand-dark py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Ready for a cleaner home?</h2>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">Join hundreds of happy Sydney siders. Book your clean today in less than 60 seconds.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/contact">
              <Button size="lg" variant="primary">Get a Free Quote</Button>
            </Link>
            <a href={`tel:${CONTACT_PHONE_TEL}`}>
              <Button size="lg" variant="outline" className="border-brand-light text-brand-light hover:bg-brand-light/10">Call {CONTACT_PHONE}</Button>
            </a>
          </div>
        </div>
      </section>

      {/* Local Trust Footer - Visual Map Rep */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 text-brand-primary mb-2">
            <MapPin className="w-5 h-5" />
            <span className="font-semibold tracking-wide uppercase">Servicing All Sydney Suburbs</span>
          </div>
          <p className="text-gray-500 text-sm">Inner West • Eastern Suburbs • North Shore • CBD • The Hills • Sutherland Shire</p>
        </div>
      </section>
    </>
  );
};

// Quick fix for missing import
function Sparkles(props: any) { return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L12 3Z" /><path d="M5 3v4" /><path d="M9 3v4" /><path d="M3 5h4" /><path d="M3 9h4" /></svg> }