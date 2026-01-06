import React, { useState } from 'react';
import { Section } from '../components/UI';
import { Plus, Minus } from 'lucide-react';

const FAQItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-white/10">
      <button 
        className="w-full py-6 flex items-center justify-between text-left focus:outline-none group"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className={`text-lg font-medium transition-colors ${isOpen ? 'text-brand-blue' : 'text-white group-hover:text-white/90'}`}>
          {question}
        </span>
        <span className={`ml-4 transition-transform duration-300 ${isOpen ? 'rotate-180 text-brand-blue' : 'text-white/50'}`}>
          {isOpen ? <Minus /> : <Plus />}
        </span>
      </button>
      <div 
        className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-40 opacity-100 mb-6' : 'max-h-0 opacity-0'}`}
      >
        <p className="text-white/70 leading-relaxed">
          {answer}
        </p>
      </div>
    </div>
  );
};

const FAQ: React.FC = () => {
  const faqs = [
    {
      question: "Is my idea protected?",
      answer: "Yes. NovaSphere is designed to secure and protect your submissions before they are visible to investors."
    },
    {
      question: "How do investors join?",
      answer: "Investors join a curated network after verification."
    },
    {
      question: "Does NovaSphere take equity?",
      answer: "Only if the founder chooses an equity-based model. Otherwise, we charge a transparent platform fee."
    },
    {
      question: "When will NovaSphere launch?",
      answer: "We are currently building the MVP. Join the waitlist to stay updated."
    }
  ];

  return (
    <>
      <div className="pt-20 pb-10 px-6 text-center bg-white/[0.02]">
        <h1 className="font-heading text-4xl md:text-6xl font-bold mb-4">FAQ</h1>
        <p className="text-white/60 max-w-2xl mx-auto">Common questions about our mission and platform.</p>
      </div>

      <Section className="max-w-3xl">
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-10">
          {faqs.map((faq, idx) => (
            <FAQItem key={idx} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </Section>
    </>
  );
};

export default FAQ;
