import { getSession, fetchMyProfile, signOut } from './auth.js';
import { canAccessDashboard, getDashboardPath } from './permissions.js';
import { isSupabaseConfigured } from './supabase.js';

export async function requireRolePage(expectedRole, onAuthorized) {
  if (!isSupabaseConfigured()) {
    onAuthorized({
      mode: 'unconfigured',
      profile: {
        full_name: 'Setup Required',
        role: expectedRole,
        account_status: 'pending_config'
      }
    });
    return;
  }

  try {
    const session = await getSession();
    if (!session) {
      window.location.replace('/index.html');
      return;
    }

    const profile = await fetchMyProfile(session.user.id);

    if (profile.account_status === 'pending_approval' || profile.account_status === 'pending') {
      onAuthorized({ mode: 'pending', profile, session });
      return;
    }

    if (profile.account_status && profile.account_status !== 'active') {
      onAuthorized({ mode: 'blocked', profile, session });
      return;
    }

    if (!canAccessDashboard(profile, expectedRole)) {
      const target = getDashboardPath(profile.role);
      if (window.location.pathname !== target) {
        window.location.replace(target);
      } else {
        onAuthorized({ mode: 'denied', profile, session });
      }
      return;
    }

    onAuthorized({ mode: 'authorized', profile, session });
  } catch (err) {
    onAuthorized({ mode: 'error', error: err });
  }
}

export async function redirectIfAuthenticated() {
  if (!isSupabaseConfigured()) return;
  try {
    const session = await getSession();
    if (!session) return;
    const profile = await fetchMyProfile(session.user.id);
    if (profile?.account_status === 'active' && profile?.role) {
      window.location.replace(getDashboardPath(profile.role));
    }
  } catch {
    // Stay on login page and let user sign in cleanly.
  }
}

export { signOut };
