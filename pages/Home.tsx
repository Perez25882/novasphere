import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, Eye, TrendingUp, ChevronRight, Loader2, CheckCircle } from 'lucide-react';
import { Section, Button, Input, Select } from '../components/UI';
import { useWaitlistForm } from '../hooks/useWaitlistForm';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const { formData, status, errorMessage, handleChange, handleSubmit } = useWaitlistForm();

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center text-center px-6 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-hero-glow z-0"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-blue/10 rounded-full blur-[100px] z-0 pointer-events-none"></div>

        <div className="relative z-10 max-w-4xl mx-auto animate-fade-in-up">
          {/* Logo Icon */}
          <div className="mb-8 flex justify-center">
             <div className="relative">
                <div className="absolute inset-0 bg-brand-blue/30 blur-2xl rounded-full"></div>
                <img src="/assets/NovaSphere fav.png" alt="NovaSphere" className="relative w-24 h-24 md:w-32 md:h-32 drop-shadow-[0_0_25px_rgba(58,124,255,0.6)]" />
             </div>
          </div>
          
          <h1 className="font-heading text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Innovation deserves <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-white">access.</span>
          </h1>
          <p className="text-xl text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
            A new platform giving overlooked founders global visibility, protection, and opportunity.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
               <Button variant="primary" className="w-full sm:w-auto text-lg px-10">Join the Waitlist</Button>
            </Link>
            <Link to="/about">
               <Button variant="outline" className="w-full sm:w-auto text-lg px-10">Learn More</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <Section className="border-t border-white/5 bg-white/[0.02]">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">
              Africa doesn’t lack talent. <br />
              <span className="text-brand-blue">We lack access.</span>
            </h2>
          </div>
          <div>
            <p className="text-white/70 text-lg leading-relaxed mb-6">
              Across Africa and other underserved regions, brilliant innovators struggle—not because their ideas aren’t good enough, but because they lack access to funding, networks, visibility, and trust. 
            </p>
            <p className="text-white/70 text-lg leading-relaxed">
              NovaSphere bridges this gap by giving founders a fair platform where their ideas can be genuinely seen, supported, and protected.
            </p>
          </div>
        </div>
      </Section>

      {/* Mission */}
      <Section className="text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-6">We’re building a new world of opportunity.</h2>
          <p className="text-xl text-white/70 leading-relaxed">
            NovaSphere exists to connect great ideas with the people who can help them grow. Our mission is to give talented founders a fair shot and give investors access to high-potential startups they would’ve never discovered.
          </p>
        </div>
      </Section>

      {/* Value Highlights */}
      <Section>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: <ShieldCheck className="w-10 h-10 text-brand-blue" />,
              title: "Idea Protection",
              desc: "Your innovation is yours. We secure your intellectual property."
            },
            {
              icon: <Eye className="w-10 h-10 text-brand-purple" />,
              title: "Fair Visibility",
              desc: "No bias. No gatekeeping. Merit-based exposure."
            },
            {
              icon: <TrendingUp className="w-10 h-10 text-brand-soft" />,
              title: "Smart Investor Matching",
              desc: "Connecting vision with capital intelligently."
            }
          ].map((item, idx) => (
            <div key={idx} className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-all duration-300">
              <div className="mb-6">{item.icon}</div>
              <h3 className="font-heading text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-white/60">{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Join Waitlist (Embedded) */}
      <Section id="join-waitlist" className="bg-gradient-to-b from-transparent to-brand-blue/5">
        <div className="max-w-md mx-auto bg-black/50 border border-white/10 p-8 md:p-10 rounded-3xl backdrop-blur-sm">
          <h2 className="font-heading text-2xl font-bold mb-6 text-center">Join the Waitlist</h2>
          
          {status === 'success' ? (
            <div className="text-center py-8">
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">You're on the list!</h3>
              <p className="text-white/60">Thank you for joining. We'll be in touch soon.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="home-name" className="sr-only">Name</label>
                <Input
                  id="home-name"
                  name="name"
                  type="text"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  disabled={status === 'submitting'}
                />
              </div>
              <div>
                <label htmlFor="home-email" className="sr-only">Email</label>
                <Input
                  id="home-email"
                  name="email"
                  type="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={status === 'submitting'}
                />
              </div>
              <div>
                <label htmlFor="home-role" className="sr-only">Role</label>
                <Select
                  id="home-role"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  required
                  disabled={status === 'submitting'}
                >
                  <option value="" disabled className="text-gray-500">Are you a Founder or Investor?</option>
                  <option value="founder" className="bg-black text-white">Founder</option>
                  <option value="investor" className="bg-black text-white">Investor</option>
                </Select>
              </div>
              
              {status === 'error' && (
                <p className="text-red-400 text-sm text-center">{errorMessage}</p>
              )}
              
              <Button
                type="submit"
                variant="primary"
                className="w-full mt-2"
                disabled={status === 'submitting'}
              >
                {status === 'submitting' ? (
                  <span className="flex items-center justify-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Submitting...
                  </span>
                ) : (
                  'Submit'
                )}
              </Button>
              <p className="text-center text-white/40 text-sm pt-2">
                Be the first to experience NovaSphere when we launch.
              </p>
            </form>
          )}
        </div>
      </Section>
    </>
  );
};

export default Home;