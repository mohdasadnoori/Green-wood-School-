# Green Wood School, Budaun — Phase 1

Mobile-first Web App + PWA foundation with Supabase Auth and role-based routing.

## Setup
1. Add your original logo files inside `assets/`:
   - `assets/school-logo.png`
   - `assets/icon-192.png`
   - `assets/icon-512.png`
2. Open `src/js/config.js` and add your Supabase **Project URL** and **anon/publishable key** only. Never add `service_role` or secret keys.
3. Run `supabase.sql` in your Supabase SQL Editor.
4. Deploy on Render as a **Static Site** with Build Command left blank and Publish Directory set to `.`.
