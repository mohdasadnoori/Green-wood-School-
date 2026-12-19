import { requireRolePage, signOut } from './router.js';
import { renderHeader, renderBottomNav, renderStateBanner, renderProfileCard, registerServiceWorker } from './common.js';

registerServiceWorker();

const ROLE = 'director';
const mainEl = document.getElementById('main-content');
let currentProfile = null;
let currentTab = 'home';

function renderTab(tab) {
  currentTab = tab;
  if (tab === 'profile') {
    mainEl.innerHTML = renderProfileCard(currentProfile);
    document.getElementById('sign-out-btn')?.addEventListener('click', () => signOut());
    return;
  }

  if (tab === 'notifications') {
    mainEl.innerHTML = `<div class="card"><h2 class="card-title">Notifications</h2><p class="muted">No unread notifications yet. Connected to Supabase in Phase 7.</p></div>`;
    return;
  }

  if (tab === 'activity') {
    mainEl.innerHTML = `<div class="card"><h2 class="card-title">School Analytics (Read-Only)</h2><p class="muted">Attendance, fee, and exam analytics will load in Phase 8.</p></div>`;
    return;
  }

  mainEl.innerHTML = `
    <div class="stack-lg">
      <div class="stats-grid">
        <div class="stat-card"><div class="stat-label">Students</div><div class="stat-value">—</div></div>
        <div class="stat-card"><div class="stat-label">Teachers</div><div class="stat-value">—</div></div>
        <div class="stat-card"><div class="stat-label">Today's Attendance</div><div class="stat-value">—</div></div>
        <div class="stat-card"><div class="stat-label">Fee Collection</div><div class="stat-value">—</div></div>
      </div>
      <div class="card">
        <h2 class="card-title">Director Overview (Read-Only)</h2>
        <p class="muted">Phase 1 shell verified. Operational edits are disabled for Director accounts.</p>
      </div>
      <div class="modules-grid">
        <button class="module-tile" type="button" data-tab="activity"><strong>Analytics & Trends</strong><span>Phase 8</span></button>
        <button class="module-tile" type="button" data-tab="notifications"><strong>School Notices</strong><span>Phase 7</span></button>
        <button class="module-tile" type="button" data-tab="profile"><strong>Account Profile</strong><span>View details</span></button>
      </div>
    </div>
  `;

  mainEl.querySelectorAll('.module-tile[data-tab]').forEach((el) => {
    el.addEventListener('click', () => {
      renderTab(el.dataset.tab);
      renderBottomNav(ROLE, el.dataset.tab, renderTab);
    });
  });
}

requireRolePage(ROLE, (state) => {
  currentProfile = state.profile || { full_name: 'Director', role: ROLE, account_status: 'active' };
  renderHeader({
    role: ROLE,
    profile: currentProfile,
    unreadCount: 0,
    onBellClick: () => {
      renderTab('notifications');
      renderBottomNav(ROLE, 'notifications', renderTab);
    }
  });

  if (state.mode !== 'authorized' && state.mode !== 'unconfigured') {
    renderStateBanner(mainEl, { ...state, role: ROLE });
    return;
  }

  renderTab(currentTab);
  if (state.mode === 'unconfigured') {
    const banner = document.createElement('div');
    renderStateBanner(banner, { ...state, role: ROLE });
    mainEl.prepend(banner);
  }
  renderBottomNav(ROLE, currentTab, renderTab);
});
