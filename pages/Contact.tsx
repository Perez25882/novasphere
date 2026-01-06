import React from 'react';
import { Section, Input, TextArea, Button, Select } from '../components/UI';
import { Mail, Loader2, CheckCircle } from 'lucide-react';
import { useWaitlistForm } from '../hooks/useWaitlistForm';

const Contact: React.FC = () => {
  const { formData, status, errorMessage, handleChange, handleSubmit } = useWaitlistForm();

  return (
    <>
      <Section className="min-h-[80vh] flex flex-col items-center justify-center">
        <div className="w-full max-w-lg">
          <div className="text-center mb-10">
            <h1 className="font-heading text-4xl font-bold mb-4">Join Us</h1>
            <p className="text-white/60">
              We’re building a new world of opportunity. Be part of the change.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 p-8 md:p-10 rounded-3xl backdrop-blur-md">
            {status === 'success' ? (
              <div className="text-center py-8">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">You're on the list!</h3>
                <p className="text-white/60">Thank you for joining NovaSphere. We'll be in touch soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-white/80 mb-2">Name</label>
                  <Input
                    id="contact-name"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    disabled={status === 'submitting'}
                  />
                </div>
                
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-white/80 mb-2">Email</label>
                  <Input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    disabled={status === 'submitting'}
                  />
                </div>

                <div>
                  <label htmlFor="contact-role" className="block text-sm font-medium text-white/80 mb-2">I am a...</label>
                  <Select
                    id="contact-role"
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    required
                    disabled={status === 'submitting'}
                  >
                    <option value="" disabled className="text-gray-500">Select your role</option>
                    <option value="founder" className="bg-black text-white">Founder</option>
                    <option value="investor" className="bg-black text-white">Investor</option>
                  </Select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-white/80 mb-2">Message (Optional)</label>
                  <TextArea
                    id="contact-message"
                    name="message"
                    rows={4}
                    placeholder="How can we help you?"
                    value={formData.message || ''}
                    onChange={handleChange}
                    disabled={status === 'submitting'}
                  />
                </div>

                {status === 'error' && (
                  <p className="text-red-400 text-sm text-center">{errorMessage}</p>
                )}

                <Button
                  type="submit"
                  variant="primary"
                  className="w-full"
                  disabled={status === 'submitting'}
                >
                  {status === 'submitting' ? (
                    <span className="flex items-center justify-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Submitting...
                    </span>
                  ) : (
                    'Join Waitlist'
                  )}
                </Button>
              </form>
            )}

            <div className="mt-8 pt-8 border-t border-white/10 text-center">
              <p className="text-white/50 text-sm mb-2">Have a specific question?</p>
              <a href="mailto:novasphere37@gmail.com" className="flex items-center justify-center gap-2 text-brand-blue hover:text-white transition-colors">
                <Mail size={16} />
                <span>NovaSphere Team</span>
              </a>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
};

export default Contact;
