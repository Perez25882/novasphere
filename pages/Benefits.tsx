import React from 'react';
import { Section } from '../components/UI';
import { CheckCircle2, User, Briefcase } from 'lucide-react';

const Benefits: React.FC = () => {
  return (
    <>
      <div className="pt-20 pb-10 px-6 text-center bg-white/[0.02]">
        <h1 className="font-heading text-4xl md:text-6xl font-bold mb-4">Benefits</h1>
        <p className="text-white/60 max-w-2xl mx-auto">Creating value for both sides of the ecosystem.</p>
      </div>

      <Section>
        <div className="grid md:grid-cols-2 gap-8 md:gap-16">
          {/* For Founders */}
          <div className="bg-gradient-to-b from-white/5 to-transparent border border-white/10 rounded-3xl p-8 md:p-12">
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-brand-blue/20 rounded-xl text-brand-blue">
                <User size={32} />
              </div>
              <h2 className="font-heading text-3xl font-bold">For Founders</h2>
            </div>
            
            <ul className="space-y-6">
              {[
                "Protected idea submission",
                "Equal visibility regardless of background",
                "Access to investors beyond geographical limits",
                "Clear accountability and transparency",
                "Optional equity or flat fee model"
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-brand-blue shrink-0" />
                  <span className="text-lg text-white/80">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* For Investors */}
          <div className="bg-gradient-to-b from-white/5 to-transparent border border-white/10 rounded-3xl p-8 md:p-12">
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-brand-purple/20 rounded-xl text-brand-purple">
                <Briefcase size={32} />
              </div>
              <h2 className="font-heading text-3xl font-bold">For Investors</h2>
            </div>
            
            <ul className="space-y-6">
              {[
                "Curated deal flow from emerging markets",
                "Access to overlooked high-potential innovations",
                "Transparent and structured founder profiles",
                "Optional direct communication once matched",
                "Early access to emerging market disruptions"
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-brand-purple shrink-0" />
                  <span className="text-lg text-white/80">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
    </>
  );
};

export default Benefits;
