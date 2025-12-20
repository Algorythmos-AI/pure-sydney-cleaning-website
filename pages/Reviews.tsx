import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Quote } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { REVIEWS } from '../constants';

export const Reviews: React.FC = () => {
  return (
    <div className="bg-white">
      <div className="bg-brand-secondary py-20 text-center px-4 text-white">
        <h1 className="text-4xl font-bold mb-4">Client Love</h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">Don't just take our word for it. Here is what Sydney locals are saying about us.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
         <div className="grid md:grid-cols-2 gap-8 mb-16">
            {REVIEWS.map((review) => (
              <div key={review.id} className="bg-gray-50 p-10 rounded-2xl border border-gray-100 relative">
                <Quote className="absolute top-8 right-8 w-12 h-12 text-brand-light opacity-50" />
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-brand-sand fill-brand-sand" />
                  ))}
                </div>
                <p className="text-brand-secondary text-lg mb-8 italic leading-relaxed">"{review.text}"</p>
                <div className="flex items-center">
                   <div className="w-10 h-10 bg-brand-primary rounded-full flex items-center justify-center text-white font-bold mr-4">
                      {review.name.charAt(0)}
                   </div>
                   <div>
                      <p className="font-bold text-brand-secondary">{review.name}</p>
                      <p className="text-sm text-gray-500">{review.location} • {review.date}</p>
                   </div>
                </div>
              </div>
            ))}
         </div>

         <div className="text-center bg-brand-light p-12 rounded-3xl">
            <h2 className="text-2xl font-bold text-brand-secondary mb-4">Have you used our service?</h2>
            <p className="text-gray-600 mb-8 max-w-lg mx-auto">We value your feedback. It helps us improve and helps others find reliable cleaners.</p>
            <Button variant="outline">Leave a Review on Google</Button>
         </div>
      </div>
    </div>
  );
};