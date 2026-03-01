import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://pcppcarjamhluaetyqkz.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_LTr3PuzL63eHW9YR6veGkA_LruSGSRi';

if (!supabaseUrl || !supabaseAnonKey || supabaseAnonKey.startsWith('sb_')) {
  console.warn('Supabase configuration issue:');
  if (!supabaseUrl) console.warn('- Supabase URL is missing.');
  if (!supabaseAnonKey) console.warn('- Supabase Anon Key is missing.');
  if (supabaseAnonKey?.startsWith('sb_')) {
    console.warn('- The provided Anon Key looks like a Stripe key (starts with "sb_"). Supabase keys usually start with "eyJ".');
  }
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  global: {
    fetch: window.fetch.bind(window),
  },
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  }
});
