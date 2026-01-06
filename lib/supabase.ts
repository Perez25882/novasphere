import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    'Supabase credentials not found. Please add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env.local file.'
  );
}

export const supabase = createClient(
  supabaseUrl || '',
  supabaseAnonKey || ''
);

export type WaitlistEntry = {
  name: string;
  email: string;
  role: 'founder' | 'investor' | '';
  message?: string;
};

export async function submitToWaitlist(entry: WaitlistEntry): Promise<{ success: boolean; error?: string }> {
  try {
    // Check if email already exists
    const { data: existing } = await supabase
      .from('waitlist')
      .select('email')
      .eq('email', entry.email)
      .single();

    if (existing) {
      return { success: false, error: 'This email is already on the waitlist.' };
    }

    const { error } = await supabase.from('waitlist').insert([
      {
        name: entry.name,
        email: entry.email,
        role: entry.role,
        message: entry.message || null,
        created_at: new Date().toISOString(),
      },
    ]);

    if (error) {
      console.error('Supabase error:', error);
      return { success: false, error: 'Failed to join waitlist. Please try again.' };
    }

    return { success: true };
  } catch (err) {
    console.error('Unexpected error:', err);
    return { success: false, error: 'An unexpected error occurred. Please try again.' };
  }
}
