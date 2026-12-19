import { APP_CONFIG } from './config.js';
import { ROLE_NAV } from './permissions.js';
import { signOut } from './auth.js';

export function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js').catch(() => {
        // Non-blocking PWA registration failure.
      });
    });
  }
}

export function renderHeader({ role, profile, unreadCount = 0, onBellClick }) {
  const headerEl = document.getElementById('app-header');
  if (!headerEl) return;

  const displayName = escapeHtml(profile?.full_name || 'User');
  headerEl.innerHTML = `
    <header class="topbar">
      <div class="topbar-brand">
        <img class="brand-logo" src="${APP_CONFIG.logoPath}" alt="${APP_CONFIG.schoolName} logo">
        <div>
          <p class="brand-title">${APP_CONFIG.schoolName}</p>
          <p class="brand-sub">${APP_CONFIG.location} · Welcome, ${displayName}</p>
        </div>
      </div>
      <div class="topbar-actions">
        <span class="role-pill">${escapeHtml(role)}</span>
        <button id="bell-btn" class="icon-btn" type="button" aria-label="Notifications">
          🔔
          <span id="notif-badge" class="badge-count ${unreadCount > 0 ? '' : 'hidden'}">${unreadCount}</span>
        </button>
      </div>
    </header>
  `;

  document.getElementById('bell-btn')?.addEventListener('click', () => {
    if (typeof onBellClick === 'function') onBellClick();
  });
}

export function renderBottomNav(role, activeTab = 'home', onSelect) {
  const navEl = document.getElementById('bottom-nav');
  if (!navEl) return;

  const items = ROLE_NAV[role] || ROLE_NAV.student;
  navEl.innerHTML = `
    <nav class="bottom-nav" aria-label="Primary navigation">
      ${items
        .map(
          (item) => `
        <button class="nav-item ${item.id === activeTab ? 'active' : ''}" data-tab="${item.id}" type="button">
          <span>${item.icon}</span>
          <span>${item.label}</span>
        </button>
      `
        )
        .join('')}
    </nav>
  `;

  navEl.querySelectorAll('.nav-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;
      navEl.querySelectorAll('.nav-item').forEach((el) => el.classList.toggle('active', el.dataset.tab === tab));
      if (typeof onSelect === 'function') onSelect(tab);
    });
  });
}

export function renderStateBanner(container, { mode, profile, error, role }) {
  if (mode === 'unconfigured') {
    container.innerHTML = `
      <div class="alert alert-warning stack-sm">
        <strong>Supabase Setup Pending</strong>
        <p class="muted">Update <code>src/js/config.js</code> with your real Supabase URL and anon key to connect live ${escapeHtml(role)} data.</p>
      </div>
    `;
    return;
  }

  if (mode === 'pending') {
    container.innerHTML = `
      <div class="card stack-md">
        <div class="alert alert-warning">
          <strong>Approval Pending</strong> — Your account is waiting for Principal approval before accessing protected school modules.
        </div>
        <button id="logout-btn" class="btn btn-secondary" type="button">Sign Out</button>
      </div>
    `;
    document.getElementById('logout-btn')?.addEventListener('click', () => signOut());
    return;
  }

  if (mode === 'blocked' || mode === 'denied') {
    container.innerHTML = `
      <div class="card stack-md">
        <div class="alert alert-error">
          <strong>Access Denied</strong> — You do not have permission to view this dashboard (status: ${escapeHtml(profile?.account_status || 'restricted')}).
        </div>
        <button id="logout-btn" class="btn btn-secondary" type="button">Sign Out</button>
      </div>
    `;
    document.getElementById('logout-btn')?.addEventListener('click', () => signOut());
    return;
  }

  if (mode === 'error') {
    container.innerHTML = `
      <div class="card stack-md">
        <div class="alert alert-error">
          <strong>Connection Error</strong> — ${escapeHtml(error?.message || 'Could not verify session. Please retry.')}
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button id="retry-btn" class="btn btn-primary" type="button">Retry</button>
          <button id="logout-btn" class="btn btn-secondary" type="button">Sign Out</button>
        </div>
      </div>
    `;
    document.getElementById('retry-btn')?.addEventListener('click', () => window.location.reload());
    document.getElementById('logout-btn')?.addEventListener('click', () => signOut());
  }
}

export function renderProfileCard(profile) {
  return `
    <div class="card stack-md">
      <h2 class="card-title">Profile & Account</h2>
      <div class="stack-sm">
        <div><strong>Name:</strong> ${escapeHtml(profile?.full_name || '—')}</div>
        <div><strong>Role:</strong> ${escapeHtml(profile?.role || '—')}</div>
        <div><strong>Status:</strong> ${escapeHtml(profile?.account_status || '—')}</div>
        <div><strong>Email:</strong> ${escapeHtml(profile?.email || '—')}</div>
        <div><strong>Phone:</strong> ${escapeHtml(profile?.phone || '—')}</div>
      </div>
      <button id="sign-out-btn" class="btn btn-danger" type="button">Sign Out</button>
    </div>
  `;
}
