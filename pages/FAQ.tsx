import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { GENERAL_FAQS } from '../constants';

const AccordionItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
    const [isOpen, setIsOpen] = React.useState(false);

    return (
        <div className="border-b border-gray-200 last:border-0">
            <button 
                className="w-full py-6 flex justify-between items-center text-left focus:outline-none"
                onClick={() => setIsOpen(!isOpen)}
            >
                <span className="text-lg font-bold text-brand-secondary pr-4">{question}</span>
                {isOpen ? <ChevronUp className="w-5 h-5 text-brand-primary" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
            </button>
            <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96 opacity-100 pb-6' : 'max-h-0 opacity-0'}`}>
                <p className="text-gray-600 leading-relaxed">{answer}</p>
            </div>
        </div>
    );
};

export const FAQ: React.FC = () => {
  return (
    <div className="bg-white">
       <div className="bg-brand-light py-20 text-center px-4">
        <h1 className="text-4xl font-bold text-brand-secondary mb-4">Frequently Asked Questions</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">Everything you need to know about booking with Pure Sydney Cleaning.</p>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-20">
         <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
            {GENERAL_FAQS.map((faq, idx) => (
                <AccordionItem key={idx} question={faq.question} answer={faq.answer} />
            ))}
         </div>

         <div className="mt-16 text-center">
            <h3 className="text-xl font-bold text-brand-secondary mb-4">Still have questions?</h3>
            <p className="text-gray-600 mb-8">Can't find the answer you're looking for? Please chat to our friendly team.</p>
            <Link to="/contact">
                <Button>Contact Us</Button>
            </Link>
         </div>
      </div>
    </div>
  );
};