import React, { useState, useCallback } from 'react';
import { submitToWaitlist, WaitlistEntry } from '../lib/supabase';

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

interface UseWaitlistFormReturn {
  formData: WaitlistEntry;
  status: FormStatus;
  errorMessage: string;
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
  handleSubmit: (e: React.FormEvent) => Promise<void>;
  resetForm: () => void;
}

const initialFormData: WaitlistEntry = {
  name: '',
  email: '',
  role: '',
  message: '',
};

export function useWaitlistForm(): UseWaitlistFormReturn {
  const [formData, setFormData] = useState<WaitlistEntry>(initialFormData);
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));
      // Clear error when user starts typing again
      if (status === 'error') {
        setStatus('idle');
        setErrorMessage('');
      }
    },
    [status]
  );

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      
      // Basic validation
      if (!formData.name.trim() || !formData.email.trim()) {
        setStatus('error');
        setErrorMessage('Please fill in all required fields.');
        return;
      }

      // Role validation
      if (!formData.role || (formData.role !== 'founder' && formData.role !== 'investor')) {
        setStatus('error');
        setErrorMessage('Please select your role (Founder or Investor).');
        return;
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        setStatus('error');
        setErrorMessage('Please enter a valid email address.');
        return;
      }

      setStatus('submitting');
      setErrorMessage('');

      const result = await submitToWaitlist(formData);

      if (result.success) {
        setStatus('success');
        setFormData(initialFormData);
      } else {
        setStatus('error');
        setErrorMessage(result.error || 'Something went wrong. Please try again.');
      }
    },
    [formData]
  );

  const resetForm = useCallback(() => {
    setFormData(initialFormData);
    setStatus('idle');
    setErrorMessage('');
  }, []);

  return {
    formData,
    status,
    errorMessage,
    handleChange,
    handleSubmit,
    resetForm,
  };
}
