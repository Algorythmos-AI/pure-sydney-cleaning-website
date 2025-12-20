import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { Check, ArrowRight, Calendar, Sparkles, XCircle, Info, HelpCircle } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { SERVICES } from '../constants';

export const ServiceDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = SERVICES.find(s => s.slug === slug);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  return (
    <div className="bg-white">
      {/* Service Hero */}
      <div className="relative bg-brand-secondary py-20 lg:py-28">
        <div className="absolute inset-0 overflow-hidden opacity-20">
            <img 
                src={`https://picsum.photos/seed/${service.imageSeed}/1200/600`} 
                alt={service.title} 
                className="w-full h-full object-cover"
            />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">{service.title}</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">{service.shortDescription}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-3 gap-12">
          
          {/* Main Content */}
          <div className="lg:col-span-2">
            
            {/* Intro & Who is this for */}
            <h2 className="text-3xl font-bold text-brand-secondary mb-6">About this Service</h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              {service.fullDescription}
            </p>
            <div className="bg-blue-50/50 border-l-4 border-brand-primary p-5 rounded-r-lg mb-10">
                <h4 className="font-bold text-brand-secondary mb-2 flex items-center">
                    <Info className="w-4 h-4 mr-2 text-brand-primary" />
                    Who is this for?
                </h4>
                <p className="text-gray-700 text-sm">{service.whoIsThisFor}</p>
            </div>

            {/* Ideal For */}
            <div className="mb-10">
                 <h3 className="text-xl font-bold text-brand-secondary mb-4">Ideal For:</h3>
                 <div className="flex flex-wrap gap-2">
                    {service.idealFor.map((item, i) => (
                        <span key={i} className="bg-brand-light text-brand-secondary px-3 py-1 rounded-full text-sm font-medium border border-gray-100">
                            {item}
                        </span>
                    ))}
                 </div>
            </div>
            
            {/* Inclusions */}
            <h3 className="text-2xl font-bold text-brand-secondary mb-6">What's Included?</h3>
            <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm mb-10">
              <ul className="grid sm:grid-cols-2 gap-y-4 gap-x-8">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <Check className="w-5 h-5 text-brand-green mt-0.5 mr-3 shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Exclusions */}
            {service.excludedFeatures && (
                <div className="mb-10">
                    <h3 className="text-xl font-bold text-brand-secondary mb-4">What's Not Included (Standard)</h3>
                    <p className="text-sm text-gray-500 mb-4">These items are not part of the standard package but many can be added as extras.</p>
                    <ul className="space-y-3">
                        {service.excludedFeatures.map((item, idx) => (
                             <li key={idx} className="flex items-center text-gray-500 text-sm">
                                <XCircle className="w-4 h-4 text-gray-400 mr-3 shrink-0" />
                                {item}
                             </li>
                        ))}
                    </ul>
                </div>
            )}

            {/* Optional Add-ons */}
            {service.addOns && (
                <div className="mb-10">
                     <h3 className="text-xl font-bold text-brand-secondary mb-4">Optional Extras</h3>
                     <div className="grid sm:grid-cols-2 gap-4">
                        {service.addOns.map((addon, idx) => (
                            <div key={idx} className="border border-gray-100 rounded-lg p-4 bg-gray-50">
                                <div className="flex justify-between items-start mb-1">
                                    <span className="font-semibold text-brand-secondary">{addon.title}</span>
                                    <span className="text-xs font-bold text-brand-primary bg-white px-2 py-0.5 rounded border border-gray-200">{addon.price}</span>
                                </div>
                                <p className="text-xs text-gray-500">{addon.description}</p>
                            </div>
                        ))}
                     </div>
                </div>
            )}

            {/* Scheduling Details Section */}
            {service.schedulingDetails && (
                <div className="mb-10">
                    <h3 className="text-2xl font-bold text-brand-secondary mb-4">Scheduling & Flexibility</h3>
                    <div className="flex items-start bg-brand-alt border border-brand-alt p-6 rounded-xl">
                        <Calendar className="w-8 h-8 text-brand-green mr-4 shrink-0" />
                        <p className="text-gray-600 leading-relaxed">
                            {service.schedulingDetails}
                        </p>
                    </div>
                </div>
            )}

            {/* Specific FAQs */}
            {service.specificFaqs && (
                <div className="mb-10">
                    <h3 className="text-2xl font-bold text-brand-secondary mb-6">Frequently Asked Questions</h3>
                    <div className="space-y-4">
                        {service.specificFaqs.map((faq, idx) => (
                            <div key={idx} className="border-b border-gray-100 pb-4">
                                <h4 className="font-bold text-gray-800 mb-2 flex items-start">
                                    <HelpCircle className="w-4 h-4 text-brand-sand mr-2 mt-1 shrink-0" />
                                    {faq.question}
                                </h4>
                                <p className="text-gray-600 text-sm pl-6">{faq.answer}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <div className="bg-brand-light border-l-4 border-brand-primary p-6 rounded-r-lg mb-10">
               <h4 className="font-bold text-brand-primary mb-2">Our Guarantee</h4>
               <p className="text-brand-secondary/80">
                 We stand behind our work. If you are not satisfied with any aspect of our {service.title}, let us know within 24 hours and we will return to re-clean the area for free.
               </p>
            </div>
          </div>

          {/* Sidebar CTA */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
              <div className="text-center mb-6">
                <span className="text-gray-500 block mb-2">Starting from</span>
                <span className="text-4xl font-bold text-brand-secondary">{service.priceStart}</span>
              </div>
              
              <ul className="space-y-4 mb-8">
                <li className="flex items-center text-sm text-gray-600">
                  <Check className="w-4 h-4 text-brand-green mr-2" /> No hidden fees
                </li>
                <li className="flex items-center text-sm text-gray-600">
                  <Check className="w-4 h-4 text-brand-green mr-2" /> Eco-friendly products
                </li>
                <li className="flex items-center text-sm text-gray-600">
                  <Check className="w-4 h-4 text-brand-green mr-2" /> Trusted professionals
                </li>
              </ul>

              <Link to="/contact">
                <Button fullWidth size="lg">Request a Quote</Button>
              </Link>
              <div className="mt-4 text-center">
                  <a href={`tel:0291234567`} className="block w-full text-center py-2 text-brand-primary font-medium hover:underline mb-4">
                      Or Call 02 9123 4567
                  </a>
                 <Link to="/services" className="inline-flex items-center justify-center px-6 py-3 border border-gray-200 rounded-lg text-gray-600 hover:bg-brand-light hover:text-brand-primary w-full transition-colors font-medium">
                    Explore Other Services
                 </Link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};