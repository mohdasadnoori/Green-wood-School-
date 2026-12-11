
window.SUPABASE_CONFIG = {
  url: "https://oiucttxrrfogriprziqb.supabase.co",
  anonKey: "sb_publishable_LLTWHtqb0dwU0Ie655kTaw_EXE3_uJu"
};

window.supabaseClient = window.supabase.createClient(
  window.SUPABASE_CONFIG.url,
  window.SUPABASE_CONFIG.anonKey
);
