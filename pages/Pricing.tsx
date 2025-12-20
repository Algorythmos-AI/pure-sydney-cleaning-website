import React from 'react';
import { Link } from 'react-router-dom';
import { Check, AlertCircle } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { SERVICES, COMMON_ADDONS } from '../constants';

export const Pricing: React.FC = () => {
    return (
        <div className="bg-white">
            <div className="bg-brand-light py-20 text-center px-4">
                <h1 className="text-4xl font-bold text-brand-secondary mb-4">Transparent Pricing</h1>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">No hidden fees, just honest rates for quality work.</p>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">

                {/* Service Pricing Cards */}
                <div className="grid lg:grid-cols-3 gap-8 mb-20">
                    {SERVICES.slice(0, 3).map((service) => (
                        <div key={service.id} className="border border-gray-200 rounded-2xl p-8 shadow-sm flex flex-col hover:border-brand-primary/50 transition-colors bg-white">
                            <h3 className="text-xl font-bold text-brand-secondary mb-2">{service.title}</h3>
                            <div className="flex items-baseline mb-6">
                                <span className="text-gray-500 mr-2 text-sm">Starting from</span>
                                <span className="text-3xl font-bold text-brand-primary">{service.priceStart}</span>
                            </div>
                            <p className="text-gray-600 text-sm mb-6 flex-grow">{service.shortDescription}</p>
                            <ul className="space-y-3 mb-8">
                                {service.features.slice(0, 4).map((f, i) => (
                                    <li key={i} className="flex items-start text-sm text-gray-700">
                                        <Check className="w-4 h-4 text-brand-primary mr-2 mt-0.5 shrink-0" />
                                        {f}
                                    </li>
                                ))}
                            </ul>
                            <Link to={`/services/${service.slug}`} className="mt-auto">
                                <Button variant="outline" fullWidth>View Details</Button>
                            </Link>
                        </div>
                    ))}
                </div>

                <div className="grid md:grid-cols-2 gap-12">
                    {/* Variables */}
                    <div>
                        <h2 className="text-2xl font-bold text-brand-secondary mb-6">What affects the price?</h2>
                        <ul className="space-y-4">
                            <li className="flex items-start">
                                <div className="bg-brand-light p-2 rounded-full mr-4"><span className="font-bold text-brand-primary">1</span></div>
                                <div>
                                    <h4 className="font-bold text-gray-800">Size of Property</h4>
                                    <p className="text-sm text-gray-600">The number of bedrooms, bathrooms, and living areas determines the time required.</p>
                                </div>
                            </li>
                            <li className="flex items-start">
                                <div className="bg-brand-light p-2 rounded-full mr-4"><span className="font-bold text-brand-primary">2</span></div>
                                <div>
                                    <h4 className="font-bold text-gray-800">Condition of Home</h4>
                                    <p className="text-sm text-gray-600">Homes that haven't been cleaned professionally in over 6 weeks may require a "Deep Clean" for the first visit.</p>
                                </div>
                            </li>
                            <li className="flex items-start">
                                <div className="bg-brand-light p-2 rounded-full mr-4"><span className="font-bold text-brand-primary">3</span></div>
                                <div>
                                    <h4 className="font-bold text-gray-800">Extras & Add-ons</h4>
                                    <p className="text-sm text-gray-600">Items like ovens, fridges, and interior windows are charged separately.</p>
                                </div>
                            </li>
                        </ul>
                    </div>

                    {/* Add-on Pricing Table */}
                    <div>
                        <h2 className="text-2xl font-bold text-brand-secondary mb-6">Optional Extras</h2>
                        <div className="border border-gray-200 rounded-xl overflow-hidden -mx-4 sm:mx-0 overflow-x-auto">
                            <table className="w-full text-left min-w-[400px]">
                                <thead className="bg-brand-light">
                                    <tr>
                                        <th className="p-4 text-sm font-bold text-brand-secondary">Service</th>
                                        <th className="p-4 text-sm font-bold text-brand-secondary text-right">Price</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {COMMON_ADDONS.map((addon, idx) => (
                                        <tr key={idx}>
                                            <td className="p-4 text-sm text-gray-700">{addon.title}</td>
                                            <td className="p-4 text-sm text-gray-700 text-right font-medium">{addon.price}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <div className="mt-6 bg-yellow-50 p-4 rounded-lg flex items-start border border-yellow-100">
                            <AlertCircle className="w-5 h-5 text-yellow-600 mr-2 shrink-0" />
                            <p className="text-sm text-yellow-800"><strong>Note:</strong> Final pricing is confirmed upon booking based on the specific details of your property.</p>
                        </div>
                    </div>
                </div>

                <div className="text-center mt-16">
                    <Link to="/contact">
                        <Button size="lg">Get Your Personalised Quote</Button>
                    </Link>
                </div>

            </div>
        </div>
    );
};