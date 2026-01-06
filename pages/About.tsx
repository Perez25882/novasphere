import React from 'react';
import { Section } from '../components/UI';
import { Target, Globe2, Lock } from 'lucide-react';

const About: React.FC = () => {
  return (
    <>
      <div className="pt-20 pb-10 px-6 text-center bg-white/[0.02]">
        <h1 className="font-heading text-4xl md:text-6xl font-bold mb-4">Why NovaSphere Exists</h1>
        <div className="w-24 h-1 bg-brand-blue mx-auto rounded-full"></div>
      </div>

      <Section>
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 relative">
             {/* Abstract Illustration */}
             <div className="relative w-full aspect-square max-w-sm mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-blue to-brand-purple rounded-full opacity-20 blur-3xl"></div>
                <div className="relative h-full w-full border border-white/10 rounded-2xl flex items-center justify-center overflow-hidden bg-white/5 backdrop-blur-sm">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 border border-white/20 rounded-full"></div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1/2 h-1/2 border border-brand-blue/30 rounded-full"></div>
                    <Globe2 className="w-16 h-16 text-white/80" />
                </div>
             </div>
          </div>
          
          <div className="order-1 md:order-2">
            <p className="text-xl text-white/80 mb-8 leading-relaxed">
              NovaSphere was created because talented founders across Africa and other underserved markets are often overlooked due to structural limitations—not ability. 
            </p>
            <p className="text-xl text-white/80 mb-8 leading-relaxed">
              We believe innovation should be judged by <span className="text-brand-blue font-semibold">potential</span>, not geography or connections.
            </p>
            
            <h3 className="font-heading text-2xl font-bold mb-6">Our Purpose</h3>
            <ul className="space-y-4">
              {[
                "Level the playing field for global innovators",
                "Make funding more accessible and transparent",
                "Ensure ideas are protected from theft",
                "Give founders a trusted place to showcase their work",
                "Help investors discover high-value opportunities early"
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-white/70">
                  <div className="mt-1 min-w-[6px] h-[6px] rounded-full bg-brand-purple"></div>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
    </>
  );
};

export default About;
