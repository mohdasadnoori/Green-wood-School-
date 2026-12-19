import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';
import { APP_CONFIG } from './config.js';

let supabaseInstance = null;

export function isSupabaseConfigured() {
  return (
    Boolean(APP_CONFIG.supabaseUrl) &&
    Boolean(APP_CONFIG.supabaseAnonKey) &&
    !APP_CONFIG.supabaseUrl.includes('YOUR_PROJECT_REF') &&
    !APP_CONFIG.supabaseAnonKey.includes('YOUR_SUPABASE_ANON_KEY')
  );
}

export function getSupabase() {
  if (!isSupabaseConfigured()) {
    throw new Error('Supabase configuration is missing. Update src/js/config.js with your project URL and anon key.');
  }
  if (!supabaseInstance) {
    supabaseInstance = createClient(APP_CONFIG.supabaseUrl, APP_CONFIG.supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true
      }
    });
  }
  return supabaseInstance;
}
