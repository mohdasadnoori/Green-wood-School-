import { getSupabase, isSupabaseConfigured } from './supabase.js';

export async function getSession() {
  if (!isSupabaseConfigured()) return null;
  const supabase = getSupabase();
  const { data, error } = await supabase.auth.getSession();
  if (error) throw error;
  return data.session;
}

export async function signInWithEmail(email, password) {
  const supabase = getSupabase();
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password
  });
  if (error) throw error;
  return data;
}

export async function sendPhoneOtp(phone) {
  const supabase = getSupabase();
  const { data, error } = await supabase.auth.signInWithOtp({
    phone: phone.trim()
  });
  if (error) throw error;
  return data;
}

export async function verifyPhoneOtp(phone, token) {
  const supabase = getSupabase();
  const { data, error } = await supabase.auth.verifyOtp({
    phone: phone.trim(),
    token: token.trim(),
    type: 'sms'
  });
  if (error) throw error;
  return data;
}

export async function requestPasswordReset(email) {
  const supabase = getSupabase();
  const redirectTo = `${window.location.origin}/index.html`;
  const { data, error } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo });
  if (error) throw error;
  return data;
}

export async function signOut() {
  if (!isSupabaseConfigured()) {
    window.location.replace('/index.html');
    return;
  }
  const supabase = getSupabase();
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
  window.location.replace('/index.html');
}

export async function fetchMyProfile(userId) {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from('profiles')
    .select('id, full_name, role, phone, email, avatar_url, account_status')
    .eq('id', userId)
    .single();
  if (error) throw error;
  return data;
}
