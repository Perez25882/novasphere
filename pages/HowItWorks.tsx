import React from 'react';
import { Section, Button } from '../components/UI';
import { UploadCloud, Search, Handshake } from 'lucide-react';
import { Link } from 'react-router-dom';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      id: 1,
      icon: <UploadCloud className="w-12 h-12 text-white" />,
      title: "Founders Submit Their Startup",
      desc: "Founder uploads high-level information about their idea or product. The platform protects the submission and organizes it for investors."
    },
    {
      id: 2,
      icon: <Search className="w-12 h-12 text-white" />,
      title: "Verified Investors Discover",
      desc: "Investors browse vetted, protected startup profiles and choose projects that align with their interests and thesis."
    },
    {
      id: 3,
      icon: <Handshake className="w-12 h-12 text-white" />,
      title: "Fair Funding & Connections",
      desc: "Founders can choose the compensation model: platform fee or small equity share. Everything is transparent."
    }
  ];

  return (
    <>
       <div className="pt-20 pb-10 px-6 text-center bg-white/[0.02]">
        <h1 className="font-heading text-4xl md:text-6xl font-bold mb-4">How It Works</h1>
        <p className="text-white/60 max-w-2xl mx-auto">A seamless path from idea to opportunity.</p>
      </div>

      <Section>
        <div className="grid lg:grid-cols-3 gap-8 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-12 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-brand-blue/30 to-transparent"></div>

          {steps.map((step) => (
            <div key={step.id} className="relative z-10 flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full bg-brand-black border border-brand-blue/50 flex items-center justify-center mb-8 shadow-[0_0_30px_rgba(58,124,255,0.2)]">
                {step.icon}
              </div>
              <div className="bg-white/5 border border-white/10 p-8 rounded-2xl w-full hover:border-brand-blue/30 transition-colors min-h-[280px]">
                <div className="text-brand-blue font-bold text-sm tracking-wider uppercase mb-3">Step {step.id}</div>
                <h3 className="font-heading text-xl font-bold mb-4">{step.title}</h3>
                <p className="text-white/70 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <Link to="/contact">
            <Button variant="primary" className="text-lg">Start Your Journey</Button>
          </Link>
        </div>
      </Section>
    </>
  );
};

export default HowItWorks;
